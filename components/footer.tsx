"use client"

import Link from "next/link"
import { Rocket, MapPin, Phone, Mail, Instagram } from "lucide-react"
import { useState } from "react"

export default function Footer() {
  const [mapLoaded, setMapLoaded] = useState(false)

  return (
    <footer className="bg-sesi-blue text-white py-8 mt-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Rocket className="h-5 w-5" />
              CXFOG Caxias Foguetes
            </h3>
            <p className="text-sm text-gray-200 mb-4">
              Sistema de gerenciamento para competições de lançamento de foguetes.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Parque da Cidade, Caxias - MA</span>
              </div>
              <a href="tel:+5599991945980" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                <span>(99) 99194-5980</span>
              </a>
              <a 
                href="https://instagram.com/cxfog.oficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>@cxfog.oficial</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/equipes" className="text-gray-200 hover:text-white transition-colors">
                  Equipes
                </Link>
              </li>
              <li>
                <Link href="/categorias" className="text-gray-200 hover:text-white transition-colors">
                  Categorias
                </Link>
              </li>
              <li>
                <Link href="/lancamentos" className="text-gray-200 hover:text-white transition-colors">
                  Lançamentos
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="text-gray-200 hover:text-white transition-colors">
                  Rankings
                </Link>
              </li>
              <li>
                <Link href="/busca" className="text-gray-200 hover:text-white transition-colors">
                  Busca
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">SESI</h3>
            <p className="text-sm text-gray-200 mb-3">
              Serviço Social da Indústria - Promovendo educação, saúde e qualidade de vida.
            </p>
            <p className="text-sm text-gray-200">
              <a
                href="https://www.sesi.org.br"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                www.sesi.org.br
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Local do Evento
            </h3>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.8234567890123!2d-43.3567890!3d-5.2123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sParque%20da%20Cidade%2C%20Caxias%20-%20MA!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do Evento - Parque da Cidade, Caxias - MA"
                className="w-full"
                onLoad={() => setMapLoaded(true)}
              />
            </div>
            <div className="mt-2 text-xs text-gray-200">
              <p className="font-medium">Parque da Cidade</p>
              <p>Caxias - Maranhão</p>
              <a
                href="https://maps.google.com/?q=Parque+da+Cidade+Caxias+MA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Ver no Google Maps →
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-sesi-lightBlue mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-200">
                © {new Date().getFullYear()} CXFOG Caxias Foguetes. Todos os direitos reservados.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-300">
              <Link href="/privacidade" className="hover:text-white transition-colors">
                Política de Privacidade
              </Link>
              <span>|</span>
              <Link href="/termos" className="hover:text-white transition-colors">
                Termos de Uso
              </Link>
              <span>|</span>
              <Link href="/contato" className="hover:text-white transition-colors">
                Contato
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
