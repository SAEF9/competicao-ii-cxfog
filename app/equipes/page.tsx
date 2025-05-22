"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash } from "lucide-react"
import Link from "next/link"
import { type Team, getTeams, deleteTeam } from "@/lib/db"
import { getCategories } from "@/lib/db"

export default function EquipesPage() {
  const [teams, setTeams] = useState<Team[]>([])
  const [categories, setCategories] = useState<Record<string, string>>({})
  const router = useRouter()

  useEffect(() => {
    const loadedTeams = getTeams()
    setTeams(loadedTeams)

    const loadedCategories = getCategories()
    const categoryMap: Record<string, string> = {}
    loadedCategories.forEach((cat) => {
      categoryMap[cat.id] = cat.name
    })
    setCategories(categoryMap)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta equipe?")) {
      deleteTeam(id)
      setTeams(teams.filter((team) => team.id !== id))
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Equipes</CardTitle>
          <CardDescription>Gerencie as equipes participantes da competição</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Link href="/equipes/novo">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nova Equipe
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground mt-2">
              Você pode cadastrar até 100 equipes com 3 competidores e 1 técnico cada.
            </p>
          </div>

          {teams.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Nenhuma equipe cadastrada. Clique em "Nova Equipe" para começar.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome da Equipe</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Membros</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teams.map((team) => (
                  <TableRow key={team.id}>
                    <TableCell className="font-medium">{team.name}</TableCell>
                    <TableCell>{categories[team.category] || "Sem categoria"}</TableCell>
                    <TableCell>{team.members.length}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Link href={`/equipes/editar/${team.id}`}>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(team.id)}>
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
