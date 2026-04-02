"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Users, List, User, Rocket } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { searchData, indexSearchData } from "@/lib/search"
import type { SearchResult } from "@/lib/search"
import { useRouter } from "next/navigation"

export default function BuscaPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const router = useRouter()

  useEffect(() => {
    indexSearchData()
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsLoading(true)
        try {
          const searchResults = await searchData(query)
          setResults(searchResults)
        } catch (error) {
          console.error("Erro na busca:", error)
          setResults([])
        } finally {
          setIsLoading(false)
        }
      } else {
        setResults([])
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [query])

  useEffect(() => {
    if (typeFilter === "all") {
      setFilteredResults(results)
    } else {
      setFilteredResults(results.filter((result) => result.type === typeFilter))
    }
  }, [results, typeFilter])

  const getIcon = (type: string) => {
    switch (type) {
      case "team":
        return <Users className="h-5 w-5" />
      case "category":
        return <List className="h-5 w-5" />
      case "participant":
        return <User className="h-5 w-5" />
      case "launch":
        return <Rocket className="h-5 w-5" />
      default:
        return <Search className="h-5 w-5" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "team":
        return "Equipe"
      case "category":
        return "Categoria"
      case "participant":
        return "Participante"
      case "launch":
        return "Lançamento"
      default:
        return type
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "team":
        return "bg-blue-100 text-blue-800"
      case "category":
        return "bg-green-100 text-green-800"
      case "participant":
        return "bg-purple-100 text-purple-800"
      case "launch":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleResultClick = (result: SearchResult) => {
    switch (result.type) {
      case "team":
        router.push(`/equipes/editar/${result.id}`)
        break
      case "category":
        router.push(`/categorias/editar/${result.id}`)
        break
      case "participant":
        router.push(`/equipes/editar/${result.data.teamId}`)
        break
      case "launch":
        router.push(`/lancamentos/editar/${result.id}`)
        break
    }
  }

  const getResultCounts = () => {
    const counts = {
      all: results.length,
      team: results.filter((r) => r.type === "team").length,
      category: results.filter((r) => r.type === "category").length,
      participant: results.filter((r) => r.type === "participant").length,
      launch: results.filter((r) => r.type === "launch").length,
    }
    return counts
  }

  const counts = getResultCounts()

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader className="bg-gradient-to-r from-sesi-blue to-sesi-lightBlue text-white">
          <div className="flex items-center gap-2">
            <Search className="h-6 w-6" />
            <CardTitle className="text-2xl">Busca Avançada</CardTitle>
          </div>
          <CardDescription className="text-gray-100">
            Encontre rapidamente equipes, categorias, participantes e lançamentos
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Digite sua busca (mínimo 2 caracteres)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="text-lg"
                />
              </div>
              <div className="w-48">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrar por tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos ({counts.all})</SelectItem>
                    <SelectItem value="team">Equipes ({counts.team})</SelectItem>
                    <SelectItem value="category">Categorias ({counts.category})</SelectItem>
                    <SelectItem value="participant">Participantes ({counts.participant})</SelectItem>
                    <SelectItem value="launch">Lançamentos ({counts.launch})</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {query.length > 0 && query.length < 2 && (
              <div className="text-center py-8 text-gray-500">Digite pelo menos 2 caracteres para buscar</div>
            )}

            {isLoading && (
              <div className="text-center py-8">
                <div className="inline-flex items-center gap-2 text-gray-500">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-sesi-blue"></div>
                  Buscando...
                </div>
              </div>
            )}

            {!isLoading && query.length >= 2 && filteredResults.length === 0 && (
              <div className="text-center py-8 text-gray-500">Nenhum resultado encontrado para "{query}"</div>
            )}

            {!isLoading && filteredResults.length > 0 && (
              <div className="space-y-3">
                <div className="text-sm text-gray-600">{filteredResults.length} resultado(s) encontrado(s)</div>

                {filteredResults.map((result, index) => (
                  <Card
                    key={`${result.type}-${result.id}-${index}`}
                    className="cursor-pointer hover:shadow-md transition-shadow border-l-4 border-l-sesi-blue"
                    onClick={() => handleResultClick(result)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-sesi-blue mt-1">{getIcon(result.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg truncate">{result.title}</h3>
                            <Badge className={getTypeColor(result.type)}>{getTypeLabel(result.type)}</Badge>
                          </div>
                          <p className="text-gray-600 mb-2">{result.subtitle}</p>

                          {/* Informações adicionais baseadas no tipo */}
                          {result.type === "team" && (
                            <div className="text-sm text-gray-500">
                              Categoria: {result.data.category || "Não definida"}
                            </div>
                          )}

                          {result.type === "participant" && (
                            <div className="text-sm text-gray-500">
                              Função: {result.data.role === "tecnico" ? "Técnico" : "Competidor"}
                            </div>
                          )}

                          {result.type === "launch" && (
                            <div className="text-sm text-gray-500">
                              Data: {new Date(result.data.timestamp).toLocaleDateString("pt-BR")}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
