"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getLaunches, saveLaunch, getTeams, getCategories } from "@/lib/db"
import type { Team, Category, Launch } from "@/lib/db"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function EditarLancamentoPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [teams, setTeams] = useState<Team[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [launch, setLaunch] = useState<Launch | null>(null)
  const [teamId, setTeamId] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [distance, setDistance] = useState("")
  const [order, setOrder] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const launches = getLaunches()
    const foundLaunch = launches.find((l) => l.id === params.id)

    if (foundLaunch) {
      setLaunch(foundLaunch)
      setTeamId(foundLaunch.teamId)
      setCategoryId(foundLaunch.categoryId)
      setDistance(foundLaunch.distance.toString())
      setOrder(foundLaunch.order.toString())
    } else {
      router.push("/lancamentos")
    }

    setTeams(getTeams())
    setCategories(getCategories())
  }, [params.id, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validação
    if (!teamId) {
      setError("Selecione uma equipe")
      return
    }

    if (!categoryId) {
      setError("Selecione uma categoria")
      return
    }

    const distanceValue = Number.parseFloat(distance)
    if (isNaN(distanceValue) || distanceValue <= 0) {
      setError("Informe uma distância válida em metros")
      return
    }

    const orderValue = Number.parseInt(order)
    if (isNaN(orderValue) || orderValue <= 0) {
      setError("Informe uma ordem de lançamento válida")
      return
    }

    if (!launch) return

    // Atualizar lançamento
    const updatedLaunch: Launch = {
      ...launch,
      teamId,
      categoryId,
      distance: distanceValue,
      order: orderValue,
    }

    // Salvar lançamento
    saveLaunch(updatedLaunch)
    router.push("/lancamentos")
  }

  if (!launch) {
    return <div className="container mx-auto py-10">Carregando...</div>
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Editar Lançamento</CardTitle>
          <CardDescription>Atualize as informações do lançamento</CardDescription>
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
              <Label htmlFor="team">Equipe</Label>
              <Select value={teamId} onValueChange={setTeamId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma equipe" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoria</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="distance">Distância (metros)</Label>
              <Input
                id="distance"
                type="number"
                step="0.01"
                min="0"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="Distância em metros"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="order">Ordem do Lançamento</Label>
              <Input
                id="order"
                type="number"
                min="1"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                placeholder="Número de ordem do lançamento"
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={() => router.push("/lancamentos")}>
              Cancelar
            </Button>
            <Button type="submit">Salvar Alterações</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
