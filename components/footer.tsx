import Link from "next/link"
import { Rocket } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-sesi-blue text-white py-6 mt-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Rocket className="h-5 w-5" />
              CXFOG Caxias Foguetes
            </h3>
            <p className="text-sm text-gray-200">
              Sistema de gerenciamento para competições de lançamento de foguetes.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/equipes" className="text-gray-200 hover:text-white">
                  Equipes
                </Link>
              </li>
              <li>
                <Link href="/categorias" className="text-gray-200 hover:text-white">
                  Categorias
                </Link>
              </li>
              <li>
                <Link href="/lancamentos" className="text-gray-200 hover:text-white">
                  Lançamentos
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="text-gray-200 hover:text-white">
                  Rankings
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">SESI</h3>
            <p className="text-sm text-gray-200">
              Serviço Social da Indústria - Promovendo educação, saúde e qualidade de vida.
            </p>
            <p className="text-sm text-gray-200 mt-2">
              <a href="https://www.sesi.org.br" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                www.sesi.org.br
              </a>
            </p>
          </div>
        </div>
        <div className="border-t border-sesi-lightBlue mt-6 pt-6 text-center text-sm text-gray-200">
          <p>© {new Date().getFullYear()} CXFOG Caxias Foguetes. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
