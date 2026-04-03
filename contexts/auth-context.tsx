"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface AuthContextType {
  isAdmin: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<{ success: boolean; message: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Credenciais do administrador
const ADMIN_USER = "admin"
const ADMIN_PASSWORD = "cxfog2026"
const AUTH_KEY = "cxfog_admin_auth"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = () => {
    try {
      if (typeof window !== "undefined") {
        const authData = localStorage.getItem(AUTH_KEY)
        if (authData) {
          const { authenticated, expiresAt } = JSON.parse(authData)
          if (authenticated && expiresAt > Date.now()) {
            setIsAdmin(true)
          } else {
            localStorage.removeItem(AUTH_KEY)
            setIsAdmin(false)
          }
        }
      }
    } catch (error) {
      setIsAdmin(false)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
      const authData = {
        authenticated: true,
        expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 horas
      }
      localStorage.setItem(AUTH_KEY, JSON.stringify(authData))
      setIsAdmin(true)
      return { success: true, message: "Login realizado com sucesso!" }
    }
    return { success: false, message: "Usuario ou senha incorretos" }
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    setIsAdmin(false)
  }

  return (
    <AuthContext.Provider value={{ isAdmin, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
