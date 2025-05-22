"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Medal, List } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getCategoryRanking, getCategories } from "@/lib/db"
import type { Category } from "@/lib/db"

export default function RankingCategoriasPage() {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [categories, setCategories] = useState<Category[]>([])
  const [ranking, setRanking] = useState<{ team: any; bestDistance: number }[]>([])

  useEffect(() => {
    const loadedCategories = getCategories()
    setCategories(loadedCategories)

    if (loadedCategories.length > 0) {
      setSelectedCategory(loadedCategories[0].id)
    }
  }, [])

  useEffect(() => {
    if (selectedCategory) {
      setRanking(getCategoryRanking(selectedCategory))
    } else {
      setRanking([])
    }
  }, [selectedCategory])

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <List className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Ranking por Categoria</CardTitle>
          </div>
          <CardDescription>Classificação da competição por categoria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[250px]">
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

          {categories.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Nenhuma categoria disponível. Cadastre categorias primeiro.</p>
              <Link href="/categorias/novo">
                <a className="text-primary hover:underline block mt-2">Cadastrar categoria</a>
              </Link>
            </div>
          ) : ranking.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Nenhum lançamento registrado nesta categoria.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Posição</TableHead>
                  <TableHead>Equipe</TableHead>
                  <TableHead className="text-right">Melhor Lançamento</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ranking.map((item, index) => (
                  <TableRow key={item.team.id} className={index < 3 ? "font-medium" : ""}>
                    <TableCell className="flex items-center gap-2">
                      {index === 0 && <Medal className="h-5 w-5 text-yellow-500" />}
                      {index === 1 && <Medal className="h-5 w-5 text-gray-400" />}
                      {index === 2 && <Medal className="h-5 w-5 text-amber-600" />}
                      {index > 2 && `${index + 1}º`}
                    </TableCell>
                    <TableCell>{item.team.name}</TableCell>
                    <TableCell className="text-right">{item.bestDistance.toFixed(2)} m</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          <div className="mt-6">
            <Link href="/ranking">
              <a className="text-primary hover:underline">Ver ranking geral</a>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
