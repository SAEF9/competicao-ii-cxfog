"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import SearchBar from "./search-bar"
import { MapPin, History, LogIn, LogOut, Shield, Instagram, Phone } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function Navbar() {
  const { isAdmin, isLoading, logout } = useAuth()

  return (
    <header className="border-b bg-sesi-blue text-white">
      <div className="container mx-auto flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <Image
            src="/images/logo-new.png"
            alt="CXFOG Caxias Foguetes"
            width={200}
            height={70}
            className="h-14 w-auto"
          />
        </Link>

        <div className="flex-1 max-w-md mx-4">
          <SearchBar />
        </div>

        <nav className="flex items-center gap-2 flex-shrink-0">
          {/* Links de visualizacao - sempre visiveis */}
          <Link href="/ranking">
            <Button variant="ghost" size="sm" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Rankings
            </Button>
          </Link>
          <Link href="/busca">
            <Button variant="ghost" size="sm" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Busca
            </Button>
          </Link>
          <Link href="/localizacao">
            <Button variant="ghost" size="sm" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Local
            </Button>
          </Link>
          <Link href="/edital">
            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white font-semibold">
              Edital
            </Button>
          </Link>
          <Link href="/historico">
            <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold flex items-center gap-1">
              <History className="h-4 w-4" />
              Historico
            </Button>
          </Link>

          {/* Links de administrador - apenas para admin */}
          {isAdmin && (
            <>
              <div className="h-6 w-px bg-white/30 mx-1" />
              <Link href="/equipes">
                <Button variant="ghost" size="sm" className="text-white hover:bg-sesi-lightBlue hover:text-white">
                  Equipes
                </Button>
              </Link>
              <Link href="/categorias">
                <Button variant="ghost" size="sm" className="text-white hover:bg-sesi-lightBlue hover:text-white">
                  Categorias
                </Button>
              </Link>
              <Link href="/lancamentos">
                <Button variant="ghost" size="sm" className="text-white hover:bg-sesi-lightBlue hover:text-white">
                  Lancamentos
                </Button>
              </Link>
              <Link href="/checkin">
                <Button size="sm" className="bg-white text-sesi-blue hover:bg-blue-50 font-semibold flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Check-in
                </Button>
              </Link>
            </>
          )}

          {/* Botao de login/logout */}
          <div className="h-6 w-px bg-white/30 mx-1" />
          {isLoading ? (
            <Button size="sm" variant="ghost" disabled className="text-white">
              ...
            </Button>
          ) : isAdmin ? (
            <Button 
              size="sm" 
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center gap-1"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          ) : (
            <Link href="/admin/login">
              <Button size="sm" className="bg-white text-sesi-blue hover:bg-blue-50 font-semibold flex items-center gap-1">
                <Shield className="h-4 w-4" />
                Admin
              </Button>
            </Link>
          )}
        </nav>
      </div>

      {/* Barra de contato */}
      <div className="bg-sesi-darkBlue py-1">
        <div className="container mx-auto flex items-center justify-center gap-6 text-xs text-gray-300">
          <a 
            href="https://instagram.com/cxfog.oficial" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Instagram className="h-3 w-3" />
            @cxfog.oficial
          </a>
          <span className="text-gray-500">|</span>
          <a 
            href="tel:+5599991945980" 
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Phone className="h-3 w-3" />
            (99) 99194-5980
          </a>
          {isAdmin && (
            <>
              <span className="text-gray-500">|</span>
              <span className="flex items-center gap-1 text-green-400">
                <Shield className="h-3 w-3" />
                Modo Administrador
              </span>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
