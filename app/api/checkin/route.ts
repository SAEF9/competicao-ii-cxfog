import { Redis } from "@upstash/redis"
import { NextRequest, NextResponse } from "next/server"

const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
})

// Coordenadas do Parque da Cidade, Caxias - MA
const EVENT_LAT = -4.8622
const EVENT_LNG = -43.3551
const MAX_DISTANCE_METERS = 500 // raio máximo de 500m para check-in

export interface CheckIn {
  id: string
  teamId: string
  teamName: string
  memberName: string
  memberRole: string
  lat: number
  lng: number
  distance: number
  timestamp: number
  status: "presente" | "fora_do_local"
}

function calcularDistancia(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371000 // raio da Terra em metros
  const rad = Math.PI / 180
  const dLat = (lat2 - lat1) * rad
  const dLng = (lng2 - lng1) * rad
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { teamId, teamName, memberName, memberRole, lat, lng } = body

    if (!teamId || !teamName || !memberName || !lat || !lng) {
      return NextResponse.json({ error: "Dados incompletos" }, { status: 400 })
    }

    const distancia = calcularDistancia(lat, lng, EVENT_LAT, EVENT_LNG)
    const status: CheckIn["status"] = distancia <= MAX_DISTANCE_METERS ? "presente" : "fora_do_local"

    const checkin: CheckIn = {
      id: `${teamId}-${memberName}-${Date.now()}`,
      teamId,
      teamName,
      memberName,
      memberRole,
      lat,
      lng,
      distance: Math.round(distancia),
      timestamp: Date.now(),
      status,
    }

    // Salvar check-in no Redis
    await redis.lpush("checkins:all", JSON.stringify(checkin))
    await redis.ltrim("checkins:all", 0, 999) // manter até 1000 check-ins

    // Salvar por equipe
    await redis.set(`checkin:team:${teamId}:${memberName}`, JSON.stringify(checkin))

    // Contador de check-ins presentes
    if (status === "presente") {
      await redis.incr("checkins:count:presente")
    }

    return NextResponse.json({ success: true, checkin })
  } catch (error) {
    console.error("Erro no check-in:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const teamId = searchParams.get("teamId")

    if (teamId) {
      // Buscar check-ins de uma equipe específica
      const keys = await redis.keys(`checkin:team:${teamId}:*`)
      const checkins: CheckIn[] = []
      for (const key of keys) {
        const data = await redis.get<string>(key)
        if (data) {
          checkins.push(typeof data === "string" ? JSON.parse(data) : data)
        }
      }
      return NextResponse.json({ checkins })
    }

    // Buscar todos os check-ins
    const raw = await redis.lrange("checkins:all", 0, 99)
    const checkins = raw.map((item) => (typeof item === "string" ? JSON.parse(item) : item))

    const totalPresente = (await redis.get<number>("checkins:count:presente")) ?? 0

    return NextResponse.json({ checkins, totalPresente })
  } catch (error) {
    console.error("Erro ao buscar check-ins:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const teamId = searchParams.get("teamId")
    const memberName = searchParams.get("memberName")

    if (!teamId || !memberName) {
      return NextResponse.json({ error: "Dados incompletos" }, { status: 400 })
    }

    await redis.del(`checkin:team:${teamId}:${memberName}`)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Erro ao remover check-in:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
