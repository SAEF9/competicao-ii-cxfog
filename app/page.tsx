"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Rocket, Users, List, Award, BarChart, History } from "lucide-react"
import Image from "next/image"
import BannerCarousel from "@/components/banner-carousel"

export default function Home() {
  return (
    <div className="container mx-auto py-10">
      <header className="mb-10 text-center">
        <div className="flex justify-center mb-6">
          <Image src="/images/logo-new.png" alt="CXFOG Caxias Foguetes" width={450} height={150} className="h-auto" />
        </div>
        <p className="text-xl text-muted-foreground">
          Sistema de gerenciamento para competicoes de lancamento de foguetes
        </p>
      </header>

      <div className="mb-10">
        <BannerCarousel />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <Users className="h-5 w-5" />
              Equipes
            </CardTitle>
            <CardDescription>Cadastre ate 100 equipes com 3 competidores e 1 tecnico cada</CardDescription>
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
            <CardDescription>Defina as categorias para a competicao</CardDescription>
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
              Lancamentos
            </CardTitle>
            <CardDescription>Registre ate 500 lancamentos por equipe e categoria</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/lancamentos">
              <Button className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">Registrar Lancamentos</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-sesi-blue">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sesi-blue">
              <Award className="h-5 w-5" />
              Ranking Geral
            </CardTitle>
            <CardDescription>Visualize a classificacao geral da competicao</CardDescription>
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
            <CardDescription>Visualize a classificacao por categoria</CardDescription>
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
