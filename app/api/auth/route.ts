import { Redis } from "@upstash/redis"
import { NextResponse } from "next/server"
import { cookies } from "next/headers"

const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
})

// Credenciais do administrador (em producao, use variaveis de ambiente)
const ADMIN_USER = "admin"
const ADMIN_PASSWORD = "cxfog2026"

export async function POST(request: Request) {
  try {
    const { username, password, action } = await request.json()

    if (action === "login") {
      if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
        // Gerar token de sessao
        const sessionToken = crypto.randomUUID()
        const expiresAt = Date.now() + 24 * 60 * 60 * 1000 // 24 horas

        // Salvar sessao no Redis
        await redis.set(`session:${sessionToken}`, {
          username,
          createdAt: Date.now(),
          expiresAt,
        }, { ex: 86400 }) // expira em 24 horas

        // Definir cookie
        const cookieStore = await cookies()
        cookieStore.set("admin_session", sessionToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          maxAge: 86400,
          path: "/",
        })

        return NextResponse.json({ success: true, message: "Login realizado com sucesso" })
      } else {
        return NextResponse.json({ success: false, message: "Usuario ou senha incorretos" }, { status: 401 })
      }
    }

    if (action === "logout") {
      const cookieStore = await cookies()
      const sessionToken = cookieStore.get("admin_session")?.value

      if (sessionToken) {
        await redis.del(`session:${sessionToken}`)
        cookieStore.delete("admin_session")
      }

      return NextResponse.json({ success: true, message: "Logout realizado com sucesso" })
    }

    if (action === "check") {
      const cookieStore = await cookies()
      const sessionToken = cookieStore.get("admin_session")?.value

      if (!sessionToken) {
        return NextResponse.json({ authenticated: false })
      }

      const session = await redis.get(`session:${sessionToken}`)

      if (!session) {
        return NextResponse.json({ authenticated: false })
      }

      return NextResponse.json({ authenticated: true, username: ADMIN_USER })
    }

    return NextResponse.json({ success: false, message: "Acao invalida" }, { status: 400 })
  } catch (error) {
    console.error("Erro na autenticacao:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
