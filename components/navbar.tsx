import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import SearchBar from "./search-bar"

export default function Navbar() {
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

        <nav className="flex gap-2 flex-shrink-0">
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
              Lançamentos
            </Button>
          </Link>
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
        </nav>
      </div>
    </header>
  )
}
