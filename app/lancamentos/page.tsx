"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash, FilterX, Rocket, Shield } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type Launch, type Team, type Category, getLaunches, deleteLaunch, getTeams, getCategories } from "@/lib/db"
import { useAuth } from "@/contexts/auth-context"

export default function LancamentosPage() {
  const [launches, setLaunches] = useState<Launch[]>([])
  const [filteredLaunches, setFilteredLaunches] = useState<Launch[]>([])
  const [teams, setTeams] = useState<Record<string, string>>({})
  const [categories, setCategories] = useState<Record<string, string>>({})
  const [teamFilter, setTeamFilter] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [teamsList, setTeamsList] = useState<Team[]>([])
  const [categoriesList, setCategoriesList] = useState<Category[]>([])
  const { isAdmin } = useAuth()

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
    if (confirm("Tem certeza que deseja excluir este lancamento?")) {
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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2 text-sesi-blue">
              <Rocket className="h-6 w-6" />
              Lancamentos
            </CardTitle>
            <CardDescription>
              {isAdmin 
                ? "Gerencie os lancamentos da competicao" 
                : "Visualize os lancamentos da competicao"
              }
            </CardDescription>
          </div>
          {isAdmin && (
            <Link href="/lancamentos/novo">
              <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                <Plus className="mr-2 h-4 w-4" />
                Novo Lancamento
              </Button>
            </Link>
          )}
        </CardHeader>
        <CardContent>
          {/* Filtros */}
          <div className="mb-4 flex flex-wrap gap-2 items-center p-4 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Filtros:</span>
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

            <Button variant="outline" size="icon" onClick={clearFilters} title="Limpar filtros">
              <FilterX className="h-4 w-4" />
            </Button>

            <span className="ml-auto text-sm text-gray-500">
              {filteredLaunches.length} lancamento(s)
            </span>
          </div>

          {filteredLaunches.length === 0 ? (
            <div className="text-center py-10">
              <Rocket className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-muted-foreground mb-4">
                {launches.length === 0
                  ? "Nenhum lancamento registrado ainda."
                  : "Nenhum lancamento corresponde aos filtros selecionados."}
              </p>
              {isAdmin && launches.length === 0 && (
                <Link href="/lancamentos/novo">
                  <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                    <Plus className="mr-2 h-4 w-4" />
                    Registrar Primeiro Lancamento
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ordem</TableHead>
                  <TableHead>Equipe</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Distancia (m)</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  {isAdmin && <TableHead>Acoes</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLaunches
                  .sort((a, b) => a.order - b.order)
                  .map((launch) => (
                  <TableRow key={launch.id}>
                    <TableCell>
                      <Badge variant="outline">{launch.order}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{teams[launch.teamId] || "Desconhecida"}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-sesi-blue/10 text-sesi-blue">
                        {categories[launch.categoryId] || "Desconhecida"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-lg text-sesi-blue">{launch.distance.toFixed(2)} m</span>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {new Date(launch.timestamp).toLocaleString("pt-BR")}
                    </TableCell>
                    {isAdmin && (
                      <TableCell>
                        <div className="flex space-x-2">
                          <Link href={`/lancamentos/editar/${launch.id}`}>
                            <Button variant="outline" size="sm" className="border-sesi-blue text-sesi-blue hover:bg-sesi-blue hover:text-white">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(launch.id)} className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {!isAdmin && launches.length > 0 && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                <Shield className="h-4 w-4" />
                Para registrar ou editar lancamentos, faca login como administrador.
              </p>
              <Link href="/admin/login">
                <Button variant="outline" size="sm" className="mt-2">
                  Fazer Login
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
