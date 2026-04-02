"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  CheckCircle2,
  XCircle,
  RefreshCw,
  Users,
  MapPin,
  Search,
  Download,
} from "lucide-react"
import type { CheckIn } from "@/app/api/checkin/route"

export default function PainelCheckIn() {
  const [checkins, setCheckins] = useState<CheckIn[]>([])
  const [loading, setLoading] = useState(true)
  const [busca, setBusca] = useState("")
  const [totalPresente, setTotalPresente] = useState(0)
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState<Date | null>(null)

  async function carregarCheckins() {
    setLoading(true)
    try {
      const res = await fetch("/api/checkin")
      const data = await res.json()
      setCheckins(data.checkins ?? [])
      setTotalPresente(data.totalPresente ?? 0)
      setUltimaAtualizacao(new Date())
    } catch {
      // silencioso
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarCheckins()
    const interval = setInterval(carregarCheckins, 30000) // atualiza a cada 30s
    return () => clearInterval(interval)
  }, [])

  const checkinsFiltrados = checkins.filter((c) => {
    const q = busca.toLowerCase()
    return (
      c.teamName.toLowerCase().includes(q) ||
      c.memberName.toLowerCase().includes(q) ||
      c.memberRole.toLowerCase().includes(q)
    )
  })

  const totalPresentes = checkinsFiltrados.filter((c) => c.status === "presente").length
  const totalForaDoLocal = checkinsFiltrados.filter((c) => c.status === "fora_do_local").length

  // Agrupar por equipe
  const porEquipe = checkinsFiltrados.reduce<Record<string, CheckIn[]>>((acc, c) => {
    if (!acc[c.teamName]) acc[c.teamName] = []
    acc[c.teamName].push(c)
    return acc
  }, {})

  function exportarCSV() {
    const linhas = [
      ["Equipe", "Participante", "Função", "Status", "Distância (m)", "Horário"],
      ...checkins.map((c) => [
        c.teamName,
        c.memberName,
        c.memberRole,
        c.status === "presente" ? "Presente" : "Fora do Local",
        c.distance,
        new Date(c.timestamp).toLocaleString("pt-BR"),
      ]),
    ]
    const csv = linhas.map((l) => l.join(";")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `checkins-cxfog-${new Date().toLocaleDateString("pt-BR").replace(/\//g, "-")}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-sesi-blue">Painel de Check-ins</h1>
          <p className="text-muted-foreground mt-1">
            Monitoramento em tempo real das presenças confirmadas
          </p>
        </div>
        <div className="flex items-center gap-2">
          {ultimaAtualizacao && (
            <p className="text-xs text-muted-foreground">
              Atualizado às {ultimaAtualizacao.toLocaleTimeString("pt-BR")}
            </p>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={carregarCheckins}
            disabled={loading}
            className="border-sesi-blue text-sesi-blue hover:bg-sesi-blue hover:text-white"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Atualizar
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportarCSV}
            className="border-green-600 text-green-700 hover:bg-green-600 hover:text-white"
          >
            <Download className="h-4 w-4 mr-2" />
            Exportar CSV
          </Button>
        </div>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-t-4 border-t-sesi-blue">
          <CardContent className="pt-5">
            <p className="text-sm text-muted-foreground">Total de Check-ins</p>
            <p className="text-3xl font-bold text-sesi-blue mt-1">{checkins.length}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-green-500">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <p className="text-sm text-muted-foreground">Presentes</p>
            </div>
            <p className="text-3xl font-bold text-green-600 mt-1">{totalPresentes}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-red-400">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-400" />
              <p className="text-sm text-muted-foreground">Fora do Local</p>
            </div>
            <p className="text-3xl font-bold text-red-500 mt-1">{totalForaDoLocal}</p>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-blue-400">
          <CardContent className="pt-5">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-400" />
              <p className="text-sm text-muted-foreground">Equipes com Check-in</p>
            </div>
            <p className="text-3xl font-bold text-blue-600 mt-1">{Object.keys(porEquipe).length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Busca */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por equipe, participante ou função..."
          className="pl-9 border-sesi-blue/30 focus-visible:ring-sesi-blue"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* Resumo por equipe */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-sesi-blue mb-4 flex items-center gap-2">
          <Users className="h-5 w-5" />
          Resumo por Equipe
        </h2>
        {Object.keys(porEquipe).length === 0 && !loading && (
          <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
              Nenhum check-in registrado ainda.
            </CardContent>
          </Card>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(porEquipe).map(([equipe, membros]) => {
            const presentes = membros.filter((m) => m.status === "presente").length
            return (
              <Card key={equipe} className="border-l-4 border-l-sesi-blue">
                <CardHeader className="pb-2 pt-4">
                  <CardTitle className="text-base text-sesi-blue flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {equipe}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {membros.map((m) => (
                    <div key={m.id} className="flex items-center justify-between text-sm">
                      <div>
                        <span className="font-medium">{m.memberName}</span>
                        <Badge variant="outline" className="ml-2 text-xs capitalize">{m.memberRole}</Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        {m.status === "presente" ? (
                          <Badge className="bg-green-500 text-white text-xs">Presente</Badge>
                        ) : (
                          <Badge className="bg-red-400 text-white text-xs">Fora</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 border-t text-xs text-muted-foreground">
                    {presentes}/{membros.length} membros presentes
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Tabela completa */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sesi-blue flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" />
            Todos os Check-ins
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading && checkins.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2 text-sesi-blue" />
              Carregando...
            </div>
          ) : checkinsFiltrados.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              Nenhum check-in encontrado.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-sesi-blue/5">
                    <TableHead className="font-semibold">Equipe</TableHead>
                    <TableHead className="font-semibold">Participante</TableHead>
                    <TableHead className="font-semibold">Função</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold">Distância</TableHead>
                    <TableHead className="font-semibold">Horário</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {checkinsFiltrados.map((c) => (
                    <TableRow key={c.id} className="hover:bg-blue-50/50">
                      <TableCell className="font-medium">{c.teamName}</TableCell>
                      <TableCell>{c.memberName}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">{c.memberRole}</Badge>
                      </TableCell>
                      <TableCell>
                        {c.status === "presente" ? (
                          <Badge className="bg-green-500 text-white flex items-center gap-1 w-fit">
                            <CheckCircle2 className="h-3 w-3" /> Presente
                          </Badge>
                        ) : (
                          <Badge className="bg-red-400 text-white flex items-center gap-1 w-fit">
                            <XCircle className="h-3 w-3" /> Fora do Local
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className={c.status === "presente" ? "text-green-600 font-medium" : "text-red-500 font-medium"}>
                          {c.distance}m
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(c.timestamp).toLocaleString("pt-BR")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
