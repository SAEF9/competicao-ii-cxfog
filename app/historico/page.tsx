"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { History, Trophy, Users, Rocket, Archive, Trash2, Eye, Plus, Shield } from "lucide-react"
import Link from "next/link"
import {
  getCompetitionHistory,
  archiveCurrentCompetition,
  clearCurrentCompetition,
  deleteCompetitionFromHistory,
  getTeams,
  type CompetitionHistory,
} from "@/lib/db"
import { useAuth } from "@/contexts/auth-context"

export default function HistoricoPage() {
  const [history, setHistory] = useState<CompetitionHistory[]>([])
  const [currentTeamsCount, setCurrentTeamsCount] = useState(0)
  const [archiveName, setArchiveName] = useState("")
  const [archiveYear, setArchiveYear] = useState(new Date().getFullYear() - 1)
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const [selectedCompetition, setSelectedCompetition] = useState<CompetitionHistory | null>(null)
  const { isAdmin } = useAuth()

  useEffect(() => {
    setHistory(getCompetitionHistory())
    setCurrentTeamsCount(getTeams().length)
  }, [])

  const handleArchive = () => {
    if (!archiveName.trim()) return

    const archived = archiveCurrentCompetition(archiveName, archiveYear)
    if (archived) {
      clearCurrentCompetition()
      setHistory(getCompetitionHistory())
      setCurrentTeamsCount(0)
      setIsArchiveDialogOpen(false)
      setArchiveName("")
    }
  }

  const handleDeleteHistory = (id: string) => {
    deleteCompetitionFromHistory(id)
    setHistory(getCompetitionHistory())
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-sesi-blue flex items-center gap-2">
            <History className="h-8 w-8" />
            Historico de Competicoes
          </h1>
          <p className="text-muted-foreground mt-1">
            Arquivo das competicoes anteriores e gerenciamento de dados
          </p>
        </div>

        {isAdmin && (
          <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white"
                disabled={currentTeamsCount === 0}
              >
                <Archive className="h-4 w-4 mr-2" />
                Arquivar e Iniciar Nova Competicao
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Arquivar Competicao Atual</DialogTitle>
                <DialogDescription>
                  Os dados atuais serao salvos no historico e os campos serao limpos para a nova competicao.
                  Esta acao nao pode ser desfeita.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome da Competicao</Label>
                  <Input
                    id="name"
                    placeholder="Ex: 2a CXFOG - Caxias Foguetes"
                    value={archiveName}
                    onChange={(e) => setArchiveName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Ano da Competicao</Label>
                  <Input
                    id="year"
                    type="number"
                    min={2020}
                    max={2030}
                    value={archiveYear}
                    onChange={(e) => setArchiveYear(parseInt(e.target.value))}
                  />
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm text-amber-800">
                    <strong>Atencao:</strong> {currentTeamsCount} equipe(s) e todos os lancamentos serao arquivados.
                    Apos o arquivamento, o sistema estara pronto para a 3a CXFOG 2026.
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button
                  onClick={handleArchive}
                  className="bg-orange-600 hover:bg-orange-700"
                  disabled={!archiveName.trim()}
                >
                  Arquivar e Limpar
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Status Atual */}
      <Card className="mb-8 border-t-4 border-t-sesi-blue">
        <CardHeader>
          <CardTitle className="text-sesi-blue">Competicao Atual - 3a CXFOG 2026</CardTitle>
          <CardDescription>Status dos dados da competicao em andamento</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Badge variant={currentTeamsCount > 0 ? "default" : "secondary"} className="text-lg px-4 py-2">
              {currentTeamsCount} equipe(s) cadastrada(s)
            </Badge>
            {currentTeamsCount === 0 && (
              <span className="text-muted-foreground">
                Sistema pronto para receber inscricoes da nova competicao
              </span>
            )}
            {currentTeamsCount > 0 && (
              <Link href="/equipes">
                <Button variant="outline" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  Ver Equipes
                </Button>
              </Link>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lista de Competicoes Arquivadas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            Competicoes Anteriores
          </CardTitle>
          <CardDescription>
            Historico completo com equipes, lancamentos e classificacoes
          </CardDescription>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma competicao arquivada ainda.</p>
              <p className="text-sm mt-2">
                Apos a competicao atual, arquive os dados para manter o historico.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((competition) => (
                <Card key={competition.id} className="border-l-4 border-l-amber-500">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-sesi-blue">{competition.name}</h3>
                        <p className="text-muted-foreground">
                          Arquivado em: {formatDate(competition.date)}
                        </p>
                        <div className="flex gap-4 mt-3">
                          <Badge variant="outline">
                            <Users className="h-3 w-3 mr-1" />
                            {competition.teams.length} equipes
                          </Badge>
                          <Badge variant="outline">
                            <Rocket className="h-3 w-3 mr-1" />
                            {competition.launches.length} lancamentos
                          </Badge>
                          <Badge variant="outline">
                            {competition.categories.length} categorias
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedCompetition(competition)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              Ver Detalhes
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>{competition.name}</DialogTitle>
                              <DialogDescription>
                                Resultado completo da competicao
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6 py-4">
                              {/* Ranking */}
                              <div>
                                <h4 className="font-semibold mb-3 flex items-center gap-2">
                                  <Trophy className="h-4 w-4 text-amber-500" />
                                  Classificacao Final
                                </h4>
                                <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead className="w-16">Pos.</TableHead>
                                      <TableHead>Equipe</TableHead>
                                      <TableHead>Categoria</TableHead>
                                      <TableHead className="text-right">Melhor Distancia</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {competition.ranking.slice(0, 10).map((item) => (
                                      <TableRow key={item.teamId}>
                                        <TableCell>
                                          {item.position <= 3 ? (
                                            <Badge
                                              className={
                                                item.position === 1
                                                  ? "bg-amber-500"
                                                  : item.position === 2
                                                  ? "bg-gray-400"
                                                  : "bg-amber-700"
                                              }
                                            >
                                              {item.position}o
                                            </Badge>
                                          ) : (
                                            <span>{item.position}o</span>
                                          )}
                                        </TableCell>
                                        <TableCell className="font-medium">{item.teamName}</TableCell>
                                        <TableCell>
                                          {competition.categories.find((c) => c.id === item.category)?.name ||
                                            item.category}
                                        </TableCell>
                                        <TableCell className="text-right font-mono">
                                          {item.bestDistance.toFixed(2)} m
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                                {competition.ranking.length > 10 && (
                                  <p className="text-sm text-muted-foreground mt-2">
                                    ... e mais {competition.ranking.length - 10} equipes
                                  </p>
                                )}
                              </div>

                              {/* Equipes */}
                              <div>
                                <h4 className="font-semibold mb-3 flex items-center gap-2">
                                  <Users className="h-4 w-4 text-sesi-blue" />
                                  Equipes Participantes ({competition.teams.length})
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                  {competition.teams.map((team) => (
                                    <Badge key={team.id} variant="outline" className="justify-start">
                                      {team.name}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        {isAdmin && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Excluir do Historico?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Esta acao ira remover permanentemente os dados de &quot;{competition.name}&quot; do historico.
                                  Esta acao nao pode ser desfeita.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeleteHistory(competition.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Excluir
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Acoes Rapidas */}
      <div className="mt-8 flex justify-center gap-4">
        {isAdmin ? (
          <Link href="/equipes/novo">
            <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
              <Plus className="h-4 w-4 mr-2" />
              Cadastrar Nova Equipe
            </Button>
          </Link>
        ) : (
          <div className="p-4 bg-gray-50 rounded-lg text-center">
            <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
              <Shield className="h-4 w-4" />
              Faca login como administrador para gerenciar competicoes.
            </p>
            <Link href="/admin/login">
              <Button variant="outline" size="sm" className="mt-2">
                Fazer Login
              </Button>
            </Link>
          </div>
        )}
        <Link href="/">
          <Button variant="outline">
            Voltar ao Inicio
          </Button>
        </Link>
      </div>
    </div>
  )
}
