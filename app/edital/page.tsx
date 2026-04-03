'use client'

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Calendar, MapPin, Users } from "lucide-react"

export default function EditalPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-sesi-blue">Edital Lançado!</h1>
        <p className="text-center text-lg text-muted-foreground mb-10">
          3ª Competição CXFOG Caxias Foguetes
        </p>

        <div className="mb-10 rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/images/edital-3-cxfog.jpg"
            alt="Edital 3ª CXFOG - Caxias Foguetes 2026"
            width={1200}
            height={700}
            className="w-full h-auto"
            priority
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Card className="border-t-4 border-t-sesi-blue">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <Calendar className="h-5 w-5" />
                Data do Evento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-sesi-blue">22 de Maio de 2026</p>
              <p className="text-muted-foreground mt-2">Inscrições abertas agora mesmo!</p>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-sesi-blue">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <MapPin className="h-5 w-5" />
                Local do Evento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">Parque da Cidade</p>
              <p className="text-muted-foreground">Caxias - Maranhão</p>
              <Link href="/localizacao">
                <Button variant="outline" size="sm" className="mt-4 w-full">
                  Ver Localização
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-t-4 border-t-sesi-blue md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <Users className="h-5 w-5" />
                Detalhes da Competição
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h3 className="font-semibold text-sesi-blue mb-2">Modalidade</h3>
                <p className="text-muted-foreground">Disputa de Alcance e Precisão</p>
              </div>
              <div>
                <h3 className="font-semibold text-sesi-blue mb-2">Composição das Equipes</h3>
                <p className="text-muted-foreground">3 competidores + 1 técnico por equipe</p>
              </div>
              <div>
                <h3 className="font-semibold text-sesi-blue mb-2">Limite de Equipes</h3>
                <p className="text-muted-foreground">Até 100 equipes podem participar</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-t-4 border-t-green-500 mb-10 bg-green-50">
          <CardHeader>
            <CardTitle className="text-green-700">Participe da Emocionante Competição!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Faça sua inscrição agora mesmo e leve sua equipe para competir no maior evento de lançamento de foguetes de Caxias!
            </p>
            <p className="text-sm text-muted-foreground font-semibold">
              Inscrições abertas! Não perca essa oportunidade.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/equipes/novo">
                <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                  Cadastrar Equipe
                </Button>
              </Link>
              <Link href="/checkin">
                <Button variant="outline" className="border-sesi-blue text-sesi-blue hover:bg-blue-50">
                  Fazer Check-in
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle>Patrocinadores e Realizadores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center justify-items-center">
              <div className="text-sm text-center text-muted-foreground">
                Organizadores e patrocinadores
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4">
              OBA • SESI • Prefeitura de Caxias • UEMA • Instituto Federal do Maranhão
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
