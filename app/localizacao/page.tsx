import GoogleMaps from "@/components/google-maps"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock, Phone, Mail, Car, Bus } from "lucide-react"

export default function LocalizacaoPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-sesi-blue mb-2">Localização do Evento</h1>
        <p className="text-lg text-muted-foreground">Competição CXFOG - Parque da Cidade, Caxias - MA</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GoogleMaps />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <MapPin className="h-5 w-5" />
                Endereço Completo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">Parque da Cidade</p>
                <p className="text-sm text-gray-600">Caxias - Maranhão</p>
                <p className="text-sm text-gray-600">CEP: 65600-000</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <Clock className="h-5 w-5" />
                Programação
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">Sábado</p>
                <p className="text-sm text-gray-600">08:00 - Credenciamento</p>
                <p className="text-sm text-gray-600">09:00 - Abertura</p>
                <p className="text-sm text-gray-600">10:00 - Início dos lançamentos</p>
                <p className="text-sm text-gray-600">17:00 - Encerramento</p>
              </div>
              <div>
                <p className="font-medium">Domingo</p>
                <p className="text-sm text-gray-600">08:00 - Continuação</p>
                <p className="text-sm text-gray-600">15:00 - Premiação</p>
                <p className="text-sm text-gray-600">16:00 - Encerramento</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <Car className="h-5 w-5" />
                Como Chegar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Car className="h-4 w-4" />
                  <span className="font-medium">De Carro</span>
                </div>
                <p className="text-sm text-gray-600">
                  Acesso pela BR-316, saída para o centro de Caxias. Estacionamento gratuito disponível.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Bus className="h-4 w-4" />
                  <span className="font-medium">Transporte Público</span>
                </div>
                <p className="text-sm text-gray-600">Linhas de ônibus urbano com parada próxima ao parque.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sesi-blue">
                <Phone className="h-5 w-5" />
                Contato
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">(99) 9999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm">contato@cxfog.com.br</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
