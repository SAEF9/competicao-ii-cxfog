"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, CheckCircle2, XCircle, Loader2, AlertCircle, Users } from "lucide-react"
import { getTeams, type Team } from "@/lib/db"
import type { CheckIn } from "@/app/api/checkin/route"

interface GeoLocation {
  lat: number
  lng: number
  accuracy: number
}

export default function CheckInForm() {
  const [teams, setTeams] = useState<Team[]>([])
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)
  const [selectedMember, setSelectedMember] = useState<string>("")
  const [location, setLocation] = useState<GeoLocation | null>(null)
  const [geoError, setGeoError] = useState<string | null>(null)
  const [loadingGeo, setLoadingGeo] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [result, setResult] = useState<CheckIn | null>(null)
  const [step, setStep] = useState<"form" | "localizando" | "resultado">("form")

  useEffect(() => {
    setTeams(getTeams())
  }, [])

  function handleTeamChange(teamId: string) {
    const team = teams.find((t) => t.id === teamId) || null
    setSelectedTeam(team)
    setSelectedMember("")
    setResult(null)
    setStep("form")
  }

  function capturarLocalizacao() {
    if (!navigator.geolocation) {
      setGeoError("Seu navegador não suporta geolocalização.")
      return
    }

    setLoadingGeo(true)
    setGeoError(null)
    setStep("localizando")

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        })
        setLoadingGeo(false)
      },
      (err) => {
        setLoadingGeo(false)
        setStep("form")
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setGeoError("Permissão de localização negada. Habilite o GPS nas configurações do navegador.")
            break
          case err.POSITION_UNAVAILABLE:
            setGeoError("Localização indisponível. Verifique se o GPS está ativado.")
            break
          case err.TIMEOUT:
            setGeoError("Tempo esgotado. Tente novamente.")
            break
          default:
            setGeoError("Erro ao obter localização.")
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    )
  }

  async function realizarCheckin() {
    if (!selectedTeam || !selectedMember || !location) return

    const member = selectedTeam.members.find((m) => m.id === selectedMember)
    if (!member) return

    setLoadingSubmit(true)

    try {
      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teamId: selectedTeam.id,
          teamName: selectedTeam.name,
          memberName: member.name,
          memberRole: member.role,
          lat: location.lat,
          lng: location.lng,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setResult(data.checkin)
        setStep("resultado")
      } else {
        setGeoError("Erro ao realizar check-in. Tente novamente.")
      }
    } catch {
      setGeoError("Erro de conexão. Verifique sua internet.")
    } finally {
      setLoadingSubmit(false)
    }
  }

  function reiniciar() {
    setSelectedTeam(null)
    setSelectedMember("")
    setLocation(null)
    setGeoError(null)
    setResult(null)
    setStep("form")
  }

  const memberSelected = selectedTeam?.members.find((m) => m.id === selectedMember)
  const canCheckin = selectedTeam && selectedMember && location

  return (
    <Card className="w-full max-w-lg mx-auto shadow-lg border-t-4 border-t-sesi-blue">
      <CardHeader className="bg-sesi-blue text-white rounded-t-lg pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <MapPin className="h-6 w-6" />
          Check-in por GPS
        </CardTitle>
        <p className="text-sm text-blue-100 mt-1">
          Parque da Cidade, Caxias — MA
        </p>
      </CardHeader>

      <CardContent className="pt-6 space-y-5">

        {/* RESULTADO */}
        {step === "resultado" && result && (
          <div className="flex flex-col items-center gap-4 py-4">
            {result.status === "presente" ? (
              <>
                <CheckCircle2 className="h-16 w-16 text-green-500" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">Check-in Confirmado!</p>
                  <p className="text-muted-foreground mt-1">
                    Você está a <span className="font-semibold text-green-600">{result.distance}m</span> do evento
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="h-16 w-16 text-red-500" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">Fora do Local</p>
                  <p className="text-muted-foreground mt-1">
                    Você está a <span className="font-semibold text-red-600">{result.distance}m</span> do evento.
                    Aproxime-se para fazer check-in.
                  </p>
                </div>
              </>
            )}

            <div className="w-full bg-muted rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Participante:</span>
                <span className="font-medium">{result.memberName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Função:</span>
                <Badge variant="outline" className="capitalize">{result.memberRole}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Equipe:</span>
                <span className="font-medium">{result.teamName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Horário:</span>
                <span className="font-medium">
                  {new Date(result.timestamp).toLocaleTimeString("pt-BR")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <Badge className={result.status === "presente" ? "bg-green-500" : "bg-red-500"}>
                  {result.status === "presente" ? "Presente" : "Fora do local"}
                </Badge>
              </div>
            </div>

            <Button onClick={reiniciar} variant="outline" className="w-full border-sesi-blue text-sesi-blue hover:bg-sesi-blue hover:text-white">
              Novo Check-in
            </Button>
          </div>
        )}

        {/* LOCALIZANDO */}
        {step === "localizando" && !location && (
          <div className="flex flex-col items-center gap-4 py-8">
            <Loader2 className="h-12 w-12 text-sesi-blue animate-spin" />
            <p className="text-lg font-medium text-sesi-blue">Obtendo localização...</p>
            <p className="text-sm text-muted-foreground text-center">
              Aguarde enquanto o GPS captura sua posição atual.
            </p>
          </div>
        )}

        {/* FORMULÁRIO */}
        {(step === "form" || (step === "localizando" && location)) && (
          <>
            {/* Equipe */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-sesi-blue" />
                Selecione a Equipe
              </label>
              <Select onValueChange={handleTeamChange} value={selectedTeam?.id ?? ""}>
                <SelectTrigger>
                  <SelectValue placeholder="Escolha sua equipe..." />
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

            {/* Membro */}
            {selectedTeam && (
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-sesi-blue" />
                  Selecione o Participante
                </label>
                <Select onValueChange={setSelectedMember} value={selectedMember}>
                  <SelectTrigger>
                    <SelectValue placeholder="Quem está fazendo check-in?" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTeam.members.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        <span className="flex items-center gap-2">
                          {m.name}
                          <Badge variant="outline" className="text-xs capitalize ml-1">{m.role}</Badge>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Localização */}
            {selectedMember && (
              <div className="space-y-3">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-sesi-blue" />
                  Localização GPS
                </label>

                {!location ? (
                  <Button
                    onClick={capturarLocalizacao}
                    disabled={loadingGeo}
                    className="w-full bg-sesi-blue hover:bg-sesi-darkBlue text-white"
                  >
                    {loadingGeo ? (
                      <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Localizando...</>
                    ) : (
                      <><Navigation className="h-4 w-4 mr-2" /> Capturar Minha Localização</>
                    )}
                  </Button>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 space-y-1 text-sm">
                    <div className="flex items-center gap-2 text-green-700 font-medium">
                      <CheckCircle2 className="h-4 w-4" />
                      Localização capturada
                    </div>
                    <p className="text-muted-foreground">
                      Lat: {location.lat.toFixed(6)} | Lng: {location.lng.toFixed(6)}
                    </p>
                    <p className="text-muted-foreground">
                      Precisão: ±{Math.round(location.accuracy)}m
                    </p>
                    <button
                      onClick={capturarLocalizacao}
                      className="text-sesi-blue underline text-xs mt-1"
                    >
                      Recapturar localização
                    </button>
                  </div>
                )}

                {geoError && (
                  <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                    <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    {geoError}
                  </div>
                )}
              </div>
            )}

            {/* Botão de check-in */}
            {canCheckin && (
              <Button
                onClick={realizarCheckin}
                disabled={loadingSubmit}
                className="w-full bg-sesi-blue hover:bg-sesi-darkBlue text-white h-12 text-base font-semibold"
              >
                {loadingSubmit ? (
                  <><Loader2 className="h-5 w-5 mr-2 animate-spin" /> Realizando Check-in...</>
                ) : (
                  <><CheckCircle2 className="h-5 w-5 mr-2" /> Confirmar Presença</>
                )}
              </Button>
            )}

            {/* Info sobre o raio */}
            <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-lg p-3 text-xs text-blue-700">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>
                O check-in é válido dentro de um raio de <strong>500 metros</strong> do Parque da Cidade, Caxias — MA.
                Certifique-se de estar no local do evento.
              </span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
