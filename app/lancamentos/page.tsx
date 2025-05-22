"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash, FilterX } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type Launch, type Team, type Category, getLaunches, deleteLaunch, getTeams, getCategories } from "@/lib/db"

export default function LancamentosPage() {
  const [launches, setLaunches] = useState<Launch[]>([])
  const [filteredLaunches, setFilteredLaunches] = useState<Launch[]>([])
  const [teams, setTeams] = useState<Record<string, string>>({})
  const [categories, setCategories] = useState<Record<string, string>>({})
  const [teamFilter, setTeamFilter] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [teamsList, setTeamsList] = useState<Team[]>([])
  const [categoriesList, setCategoriesList] = useState<Category[]>([])

  const router = useRouter()

  useEffect(() => {
    const loadedLaunches = getLaunches()
    setLaunches(loadedLaunches)
    setFilteredLaunches(loadedLaunches)

    const loadedTeams = getTeams()
    const teamMap: Record<string, string> = {}
    loadedTeams.forEach((team) => {
      teamMap[team.id] = team.name
    })
    setTeams(teamMap)
    setTeamsList(loadedTeams)

    const loadedCategories = getCategories()
    const categoryMap: Record<string, string> = {}
    loadedCategories.forEach((cat) => {
      categoryMap[cat.id] = cat.name
    })
    setCategories(categoryMap)
    setCategoriesList(loadedCategories)
  }, [])

  useEffect(() => {
    let filtered = launches

    if (teamFilter) {
      filtered = filtered.filter((launch) => launch.teamId === teamFilter)
    }

    if (categoryFilter) {
      filtered = filtered.filter((launch) => launch.categoryId === categoryFilter)
    }

    setFilteredLaunches(filtered)
  }, [launches, teamFilter, categoryFilter])

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este lançamento?")) {
      deleteLaunch(id)
      const updatedLaunches = launches.filter((launch) => launch.id !== id)
      setLaunches(updatedLaunches)
    }
  }

  const clearFilters = () => {
    setTeamFilter("")
    setCategoryFilter("")
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Lançamentos</CardTitle>
          <CardDescription>Gerencie os lançamentos da competição</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex justify-between items-center">
            <Link href="/lancamentos/novo">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Lançamento
              </Button>
            </Link>
            <div className="flex gap-2 items-center">
              <Select value={teamFilter} onValueChange={setTeamFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filtrar por equipe" />
                </SelectTrigger>
                <SelectContent>
                  {teamsList.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filtrar por categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categoriesList.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline" size="icon" onClick={clearFilters}>
                <FilterX className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {filteredLaunches.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-muted-foreground">
                {launches.length === 0
                  ? "Nenhum lançamento registrado. Clique em 'Novo Lançamento' para começar."
                  : "Nenhum lançamento corresponde aos filtros selecionados."}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipe</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Distância (m)</TableHead>
                  <TableHead>Ordem</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLaunches.map((launch) => (
                  <TableRow key={launch.id}>
                    <TableCell>{teams[launch.teamId] || "Desconhecida"}</TableCell>
                    <TableCell>{categories[launch.categoryId] || "Desconhecida"}</TableCell>
                    <TableCell>{launch.distance.toFixed(2)} m</TableCell>
                    <TableCell>{launch.order}</TableCell>
                    <TableCell>{new Date(launch.timestamp).toLocaleString("pt-BR")}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Link href={`/lancamentos/editar/${launch.id}`}>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(launch.id)}>
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
