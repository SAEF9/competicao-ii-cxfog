"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Medal, Trophy } from "lucide-react"
import Link from "next/link"
import { getGeneralRanking, getCategories } from "@/lib/db"
import type { Category } from "@/lib/db"

export default function RankingPage() {
  const [ranking, setRanking] = useState<{ team: any; bestDistance: number }[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    setRanking(getGeneralRanking())
    setCategories(getCategories())
  }, [])

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader className="bg-gradient-to-r from-sesi-blue to-sesi-lightBlue text-white">
          <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-300" />
            <CardTitle className="text-2xl">Ranking Geral</CardTitle>
          </div>
          <CardDescription className="text-gray-100">
            Classificação geral da competição de lançamento de foguetes
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {ranking.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-muted-foreground">
                Nenhum lançamento registrado ainda. Registre lançamentos para visualizar o ranking.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="w-[100px]">Posição</TableHead>
                  <TableHead>Equipe</TableHead>
                  <TableHead>Categoria</TableHead>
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
                    <TableCell>
                      {categories.find((c) => c.id === item.team.category)?.name || "Sem categoria"}
                    </TableCell>
                    <TableCell className="text-right font-medium text-sesi-blue">
                      {item.bestDistance.toFixed(2)} m
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          <div className="mt-6">
            <Link href="/ranking/categorias">
              <span className="text-sesi-blue hover:text-sesi-lightBlue hover:underline cursor-pointer">
                Ver ranking por categorias
              </span>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
