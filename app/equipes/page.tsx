"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash, Users, Shield } from "lucide-react"
import Link from "next/link"
import { type Team, getTeams, deleteTeam, getCategories } from "@/lib/db"
import { useAuth } from "@/contexts/auth-context"

export default function EquipesPage() {
  const [teams, setTeams] = useState<Team[]>([])
  const [categories, setCategories] = useState<Record<string, string>>({})
  const { isAdmin } = useAuth()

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
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2 text-sesi-blue">
              <Users className="h-6 w-6" />
              Equipes
            </CardTitle>
            <CardDescription>
              {isAdmin 
                ? "Gerencie as equipes participantes da competicao" 
                : "Visualize as equipes participantes da competicao"
              }
            </CardDescription>
          </div>
          {isAdmin && (
            <Link href="/equipes/novo">
              <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                <Plus className="mr-2 h-4 w-4" />
                Nova Equipe
              </Button>
            </Link>
          )}
        </CardHeader>
        <CardContent>
          {isAdmin && (
            <p className="text-sm text-muted-foreground mb-4">
              Voce pode cadastrar ate 100 equipes com 3 competidores e 1 tecnico cada.
            </p>
          )}

          {teams.length === 0 ? (
            <div className="text-center py-10">
              <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-muted-foreground mb-4">Nenhuma equipe cadastrada ainda.</p>
              {isAdmin && (
                <Link href="/equipes/novo">
                  <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                    <Plus className="mr-2 h-4 w-4" />
                    Cadastrar Primeira Equipe
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome da Equipe</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Membros</TableHead>
                  {isAdmin && <TableHead>Acoes</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {teams.map((team) => (
                  <TableRow key={team.id}>
                    <TableCell className="font-medium">{team.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-sesi-blue/10 text-sesi-blue">
                        {categories[team.category] || "Sem categoria"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {team.members.map((member, idx) => (
                          <p key={idx}>{member.name} ({member.role === "technician" ? "Tecnico" : "Competidor"})</p>
                        ))}
                      </div>
                    </TableCell>
                    {isAdmin && (
                      <TableCell>
                        <div className="flex space-x-2">
                          <Link href={`/equipes/editar/${team.id}`}>
                            <Button variant="outline" size="sm" className="border-sesi-blue text-sesi-blue hover:bg-sesi-blue hover:text-white">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(team.id)} className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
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

          {!isAdmin && teams.length > 0 && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                <Shield className="h-4 w-4" />
                Para cadastrar ou editar equipes, faca login como administrador.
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
