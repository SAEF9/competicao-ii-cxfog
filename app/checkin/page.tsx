import CheckInForm from "@/components/checkin-form"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Shield, CheckCircle2 } from "lucide-react"

export default function CheckInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto py-10 px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-sesi-blue mb-2">Check-in da Competição</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Confirme a presença da sua equipe no Parque da Cidade, Caxias — MA usando sua localização GPS.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Formulário principal */}
          <div className="lg:col-span-2">
            <CheckInForm />
          </div>

          {/* Informações laterais */}
          <div className="space-y-4">
            <Card className="border-l-4 border-l-sesi-blue">
              <CardContent className="pt-5 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-sesi-blue">
                  <MapPin className="h-5 w-5" />
                  Local do Evento
                </div>
                <p className="text-sm text-muted-foreground">
                  Parque da Cidade<br />
                  Caxias — Maranhão<br />
                  CEP: 65600-000
                </p>
                <a
                  href="https://maps.google.com/?q=Parque+da+Cidade+Caxias+MA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sesi-blue underline"
                >
                  Ver no Google Maps
                </a>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardContent className="pt-5 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-green-700">
                  <Clock className="h-5 w-5" />
                  Horários de Check-in
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p><span className="font-medium text-foreground">Sábado</span> — 07:30 às 09:00</p>
                  <p><span className="font-medium text-foreground">Domingo</span> — 07:30 às 09:00</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-yellow-500">
              <CardContent className="pt-5 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-yellow-700">
                  <Shield className="h-5 w-5" />
                  Como Funciona
                </div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Selecione sua equipe e seu nome
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Permita o acesso ao GPS quando solicitado
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Esteja dentro de 500m do Parque da Cidade
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Confirme sua presença com o botão de check-in
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Cada membro da equipe deve fazer seu próprio check-in
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-red-400">
              <CardContent className="pt-5 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-red-600">
                  <Shield className="h-5 w-5" />
                  Atenção
                </div>
                <p className="text-sm text-muted-foreground">
                  O check-in via GPS verifica se você está fisicamente no local do evento. Check-ins fora do raio de 500m serão registrados como &quot;Fora do Local&quot;.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
