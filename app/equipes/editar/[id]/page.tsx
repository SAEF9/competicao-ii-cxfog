"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { v4 as uuidv4 } from "uuid"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type Team, type TeamMember, getTeams, saveTeam, getCategories } from "@/lib/db"
import type { Category } from "@/lib/db"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function EditarEquipePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [team, setTeam] = useState<Team | null>(null)
  const [teamName, setTeamName] = useState("")
  const [category, setCategory] = useState("")
  const [members, setMembers] = useState<TeamMember[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    const teams = getTeams()
    const foundTeam = teams.find((t) => t.id === params.id)

    if (foundTeam) {
      setTeam(foundTeam)
      setTeamName(foundTeam.name)
      setCategory(foundTeam.category)

      // Garantir que existam 3 competidores e 1 técnico
      const competitors = foundTeam.members.filter((m) => m.role === "competidor")
      const coaches = foundTeam.members.filter((m) => m.role === "tecnico")

      let newMembers = [...competitors]

      // Adicionar competidores faltantes se necessário
      while (newMembers.length < 3) {
        newMembers.push({ id: uuidv4(), name: "", role: "competidor" })
      }

      // Adicionar técnico se não existir
      if (coaches.length === 0) {
        newMembers.push({ id: uuidv4(), name: "", role: "tecnico" })
      } else {
        newMembers = [...newMembers, ...coaches]
      }

      setMembers(newMembers)
    } else {
      router.push("/equipes")
    }

    setCategories(getCategories())
  }, [params.id, router])

  const updateMemberName = (id: string, name: string) => {
    setMembers(members.map((member) => (member.id === id ? { ...member, name } : member)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validação
    if (!teamName.trim()) {
      setError("O nome da equipe é obrigatório")
      return
    }

    if (!category) {
      setError("Selecione uma categoria")
      return
    }

    const validMembers = members.filter((m) => m.name.trim() !== "")
    if (validMembers.length < 4) {
      setError("É necessário preencher os nomes dos 3 competidores e do técnico")
      return
    }

    if (!team) return

    // Atualizar equipe
    const updatedTeam: Team = {
      ...team,
      name: teamName,
      category,
      members: validMembers,
    }

    // Salvar equipe
    saveTeam(updatedTeam)
    router.push("/equipes")
  }

  if (!team) {
    return <div className="container mx-auto py-10">Carregando...</div>
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Editar Equipe</CardTitle>
          <CardDescription>Atualize as informações da equipe</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="team-name">Nome da Equipe</Label>
              <Input
                id="team-name"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Nome da equipe"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoria</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.length === 0 ? (
                    <SelectItem value="none" disabled>
                      Nenhuma categoria disponível
                    </SelectItem>
                  ) : (
                    categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Competidores</h3>
              {members
                .filter((m) => m.role === "competidor")
                .map((member, index) => (
                  <div key={member.id} className="space-y-2">
                    <Label htmlFor={`member-${index}`}>Competidor {index + 1}</Label>
                    <Input
                      id={`member-${index}`}
                      value={member.name}
                      onChange={(e) => updateMemberName(member.id, e.target.value)}
                      placeholder={`Nome do competidor ${index + 1}`}
                    />
                  </div>
                ))}

              <h3 className="font-medium">Técnico</h3>
              {members
                .filter((m) => m.role === "tecnico")
                .map((member, index) => (
                  <div key={member.id} className="space-y-2">
                    <Label htmlFor="coach">Técnico</Label>
                    <Input
                      id="coach"
                      value={member.name}
                      onChange={(e) => updateMemberName(member.id, e.target.value)}
                      placeholder="Nome do técnico"
                    />
                  </div>
                ))}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={() => router.push("/equipes")}>
              Cancelar
            </Button>
            <Button type="submit">Salvar Alterações</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
