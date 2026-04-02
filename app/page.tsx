import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Rocket, Users, List, Award, BarChart, History } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <div className="container mx-auto py-10">
      <header className="mb-10 text-center">
        <div className="flex justify-center mb-6">
          <Image src="/images/logo-new.png" alt="CXFOG Caxias Foguetes" width={450} height={150} className="h-auto" />
        </div>
        <p className="text-xl text-muted-foreground">
          Sistema de gerenciamento para competições de lançamento de foguetes
        </p>
      </header>

      <div className="mb-10">
        <Link href="/edital">
          <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow cursor-pointer">
            <Image
              src="/images/edital-3-cxfog.jpg"
              alt="Edital 3ª CXFOG - Caxias Foguetes 2026"
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors"></div>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <Users className="h-5 w-5" />
              Equipes
            </CardTitle>
            <CardDescription>Cadastre até 100 equipes com 3 competidores e 1 técnico cada</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/equipes">
              <Button className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">Gerenciar Equipes</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <List className="h-5 w-5" />
              Categorias
            </CardTitle>
            <CardDescription>Defina as categorias para a competição</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/categorias">
              <Button className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">Gerenciar Categorias</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <Rocket className="h-5 w-5" />
              Lançamentos
            </CardTitle>
            <CardDescription>Registre até 500 lançamentos por equipe e categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/lancamentos">
              <Button className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">Registrar Lançamentos</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <Award className="h-5 w-5" />
              Ranking Geral
            </CardTitle>
            <CardDescription>Visualize a classificação geral da competição</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/ranking">
              <Button className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">Ver Ranking Geral</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <BarChart className="h-5 w-5" />
              Ranking por Categoria
            </CardTitle>
            <CardDescription>Visualize a classificação por categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/ranking/categorias">
              <Button className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">Ver Ranking por Categoria</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-orange-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-600">
              <History className="h-5 w-5" />
              Historico de Competicoes
            </CardTitle>
            <CardDescription>Arquivo das competicoes anteriores e gerenciamento de dados</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/historico">
              <Button className="w-full bg-orange-600 hover:bg-orange-700">Ver Historico</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
