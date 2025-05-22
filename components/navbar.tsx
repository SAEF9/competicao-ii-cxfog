import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Navbar() {
  return (
    <header className="border-b bg-sesi-blue text-white">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo-new.png"
            alt="CXFOG Caxias Foguetes"
            width={150}
            height={50}
            className="h-10 w-auto"
          />
        </Link>
        <nav className="flex gap-4">
          <Link href="/equipes">
            <Button variant="ghost" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Equipes
            </Button>
          </Link>
          <Link href="/categorias">
            <Button variant="ghost" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Categorias
            </Button>
          </Link>
          <Link href="/lancamentos">
            <Button variant="ghost" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Lançamentos
            </Button>
          </Link>
          <Link href="/ranking">
            <Button variant="ghost" className="text-white hover:bg-sesi-lightBlue hover:text-white">
              Rankings
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
