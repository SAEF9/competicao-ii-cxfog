import { Redis } from "@upstash/redis"
import { getTeams, getCategories, getLaunches } from "./db"

const redis = Redis.fromEnv()

export interface SearchResult {
  type: "team" | "category" | "participant" | "launch"
  id: string
  title: string
  subtitle: string
  data: any
  score: number
}

// Indexar dados no Redis para busca rápida
export async function indexSearchData() {
  try {
    const teams = getTeams()
    const categories = getCategories()
    const launches = getLaunches()

    // Indexar equipes
    for (const team of teams) {
      const searchKey = `search:team:${team.id}`
      await redis.hset(searchKey, {
        type: "team",
        id: team.id,
        title: team.name,
        subtitle: `Equipe com ${team.members.length} membros`,
        data: JSON.stringify(team),
        searchText: `${team.name} ${team.members.map((m) => m.name).join(" ")}`.toLowerCase(),
      })
    }

    // Indexar categorias
    for (const category of categories) {
      const searchKey = `search:category:${category.id}`
      await redis.hset(searchKey, {
        type: "category",
        id: category.id,
        title: category.name,
        subtitle: category.description,
        data: JSON.stringify(category),
        searchText: `${category.name} ${category.description}`.toLowerCase(),
      })
    }

    // Indexar participantes
    for (const team of teams) {
      for (const member of team.members) {
        const searchKey = `search:participant:${member.id}`
        await redis.hset(searchKey, {
          type: "participant",
          id: member.id,
          title: member.name,
          subtitle: `${member.role === "tecnico" ? "Técnico" : "Competidor"} da equipe ${team.name}`,
          data: JSON.stringify({ ...member, teamName: team.name, teamId: team.id }),
          searchText: `${member.name} ${team.name} ${member.role}`.toLowerCase(),
        })
      }
    }

    // Indexar lançamentos
    for (const launch of launches) {
      const team = teams.find((t) => t.id === launch.teamId)
      const category = categories.find((c) => c.id === launch.categoryId)

      if (team && category) {
        const searchKey = `search:launch:${launch.id}`
        await redis.hset(searchKey, {
          type: "launch",
          id: launch.id,
          title: `Lançamento #${launch.order} - ${team.name}`,
          subtitle: `${launch.distance.toFixed(2)}m - ${category.name}`,
          data: JSON.stringify({ ...launch, teamName: team.name, categoryName: category.name }),
          searchText: `${team.name} ${category.name} lançamento ${launch.order} ${launch.distance}`.toLowerCase(),
        })
      }
    }

    console.log("Dados indexados com sucesso no Redis")
  } catch (error) {
    console.error("Erro ao indexar dados:", error)
  }
}

// Buscar dados
export async function searchData(query: string): Promise<SearchResult[]> {
  if (!query || query.trim().length < 2) {
    return []
  }

  try {
    const searchQuery = query.toLowerCase().trim()
    const results: SearchResult[] = []

    // Buscar em todas as chaves de busca
    const keys = await redis.keys("search:*")

    for (const key of keys) {
      const data = await redis.hgetall(key)

      if (data && data.searchText && typeof data.searchText === "string") {
        const searchText = data.searchText.toLowerCase()

        // Calcular score baseado na relevância
        let score = 0

        // Busca exata no início (maior score)
        if (searchText.startsWith(searchQuery)) {
          score += 100
        }

        // Busca por palavras completas
        const words = searchQuery.split(" ")
        for (const word of words) {
          if (word.length > 1) {
            const wordRegex = new RegExp(`\\b${word}`, "i")
            if (wordRegex.test(searchText)) {
              score += 50
            }
          }
        }

        // Busca parcial
        if (searchText.includes(searchQuery)) {
          score += 25
        }

        if (score > 0) {
          results.push({
            type: data.type as any,
            id: data.id as string,
            title: data.title as string,
            subtitle: data.subtitle as string,
            data: JSON.parse(data.data as string),
            score,
          })
        }
      }
    }

    // Ordenar por score (maior primeiro) e limitar resultados
    return results.sort((a, b) => b.score - a.score).slice(0, 20)
  } catch (error) {
    console.error("Erro na busca:", error)
    return []
  }
}

// Limpar índice de busca
export async function clearSearchIndex() {
  try {
    const keys = await redis.keys("search:*")
    if (keys.length > 0) {
      await redis.del(...keys)
    }
    console.log("Índice de busca limpo")
  } catch (error) {
    console.error("Erro ao limpar índice:", error)
  }
}
