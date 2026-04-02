"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, Clock, Car } from "lucide-react"

export default function GoogleMaps() {
  const [mapLoaded, setMapLoaded] = useState(false)

  const handleDirections = () => {
    window.open("https://maps.google.com/?q=Parque+da+Cidade+Caxias+MA&navigate=yes", "_blank")
  }

  return (
    <Card className="w-full">
      <CardHeader className="bg-gradient-to-r from-sesi-blue to-sesi-lightBlue text-white">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Local do Evento
        </CardTitle>
        <CardDescription className="text-gray-100">Parque da Cidade - Caxias, Maranhão</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.8234567890123!2d-43.3567890!3d-5.2123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sParque%20da%20Cidade%2C%20Caxias%20-%20MA!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do Evento - Parque da Cidade, Caxias - MA"
            onLoad={() => setMapLoaded(true)}
            className="w-full"
          />

          {!mapLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sesi-blue mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Carregando mapa...</p>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-sesi-blue flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Endereço
              </h4>
              <p className="text-sm text-gray-600">
                Parque da Cidade
                <br />
                Caxias - MA, Brasil
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-sesi-blue flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Horário do Evento
              </h4>
              <p className="text-sm text-gray-600">
                Sábado: 08:00 - 17:00
                <br />
                Domingo: 08:00 - 16:00
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={handleDirections} className="flex-1 bg-sesi-blue hover:bg-sesi-lightBlue">
              <Navigation className="h-4 w-4 mr-2" />
              Como Chegar
            </Button>

            <Button
              variant="outline"
              onClick={() => window.open("https://maps.google.com/?q=Parque+da+Cidade+Caxias+MA", "_blank")}
              className="flex-1"
            >
              <Car className="h-4 w-4 mr-2" />
              Ver no Google Maps
            </Button>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg">
            <h5 className="font-medium text-sesi-blue mb-1">Informações Importantes:</h5>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Estacionamento gratuito disponível</li>
              <li>• Entrada pela Avenida Principal</li>
              <li>• Área ampla para lançamentos</li>
              <li>• Facilidades para pessoas com deficiência</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
