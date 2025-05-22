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
import { getLaunches, saveLaunch, getTeams, getCategories } from "@/lib/db"
import type { Team, Category, Launch } from "@/lib/db"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function NovoLancamentoPage() {
  const router = useRouter()
  const [teams, setTeams] = useState<Team[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [teamId, setTeamId] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [distance, setDistance] = useState("")
  const [order, setOrder] = useState("")
  const [error, setError] = useState("")
  const [launches, setLaunches] = useState<Launch[]>([])

  useEffect(() => {
    setTeams(getTeams())
    setCategories(getCategories())
    setLaunches(getLaunches())
  }, [])

  // Calcular a próxima ordem de lançamento
  useEffect(() => {
    if (teamId && categoryId) {
      const teamLaunches = launches.filter((l) => l.teamId === teamId && l.categoryId === categoryId)

      if (teamLaunches.length > 0) {
        const maxOrder = Math.max(...teamLaunches.map((l) => l.order))
        setOrder((maxOrder + 1).toString())
      } else {
        setOrder("1")
      }
    } else {
      setOrder("")
    }
  }, [teamId, categoryId, launches])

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

    // Verificar se já existem 500 lançamentos para esta equipe e categoria
    const teamCategoryLaunches = launches.filter((l) => l.teamId === teamId && l.categoryId === categoryId)

    if (teamCategoryLaunches.length >= 500) {
      setError("Limite de 500 lançamentos por equipe e categoria atingido")
      return
    }

    // Criar novo lançamento
    const newLaunch: Launch = {
      id: uuidv4(),
      teamId,
      categoryId,
      distance: distanceValue,
      order: orderValue,
      timestamp: Date.now(),
    }

    // Salvar lançamento
    saveLaunch(newLaunch)
    router.push("/lancamentos")
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Novo Lançamento</CardTitle>
          <CardDescription>Registre um novo lançamento na competição</CardDescription>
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
                  {teams.length === 0 ? (
                    <SelectItem value="none" disabled>
                      Nenhuma equipe disponível
                    </SelectItem>
                  ) : (
                    teams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>
                        {team.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
              {teams.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Você precisa cadastrar equipes primeiro.{" "}
                  <a href="/equipes/novo" className="text-blue-500 hover:underline">
                    Cadastrar equipe
                  </a>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoria</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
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
              {categories.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Você precisa cadastrar categorias primeiro.{" "}
                  <a href="/categorias/novo" className="text-blue-500 hover:underline">
                    Cadastrar categoria
                  </a>
                </p>
              )}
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
            <Button type="submit">Salvar Lançamento</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
