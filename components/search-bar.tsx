"use client"

import { useState, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, X, Users, List, User, Rocket } from "lucide-react"
import { searchData, indexSearchData } from "@/lib/search"
import type { SearchResult } from "@/lib/search"
import { useRouter } from "next/navigation"

export default function SearchBar() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Indexar dados quando o componente monta
  useEffect(() => {
    indexSearchData()
  }, [])

  // Fechar busca quando clicar fora
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Buscar com debounce
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsLoading(true)
        try {
          const searchResults = await searchData(query)
          setResults(searchResults)
          setIsOpen(true)
        } catch (error) {
          console.error("Erro na busca:", error)
          setResults([])
        } finally {
          setIsLoading(false)
        }
      } else {
        setResults([])
        setIsOpen(false)
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [query])

  const getIcon = (type: string) => {
    switch (type) {
      case "team":
        return <Users className="h-4 w-4" />
      case "category":
        return <List className="h-4 w-4" />
      case "participant":
        return <User className="h-4 w-4" />
      case "launch":
        return <Rocket className="h-4 w-4" />
      default:
        return <Search className="h-4 w-4" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "team":
        return "Equipe"
      case "category":
        return "Categoria"
      case "participant":
        return "Participante"
      case "launch":
        return "Lançamento"
      default:
        return type
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "team":
        return "bg-blue-100 text-blue-800"
      case "category":
        return "bg-green-100 text-green-800"
      case "participant":
        return "bg-purple-100 text-purple-800"
      case "launch":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleResultClick = (result: SearchResult) => {
    setIsOpen(false)
    setQuery("")

    // Navegar baseado no tipo
    switch (result.type) {
      case "team":
        router.push(`/equipes/editar/${result.id}`)
        break
      case "category":
        router.push(`/categorias/editar/${result.id}`)
        break
      case "participant":
        router.push(`/equipes/editar/${result.data.teamId}`)
        break
      case "launch":
        router.push(`/lancamentos/editar/${result.id}`)
        break
    }
  }

  const clearSearch = () => {
    setQuery("")
    setResults([])
    setIsOpen(false)
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          type="text"
          placeholder="Buscar equipes, categorias, participantes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-10"
          onFocus={() => {
            if (results.length > 0) setIsOpen(true)
          }}
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            onClick={clearSearch}
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>

      {isOpen && (
        <Card className="absolute top-full left-0 right-0 mt-1 z-50 max-h-96 overflow-y-auto">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-4 text-center text-gray-500">Buscando...</div>
            ) : results.length > 0 ? (
              <div className="divide-y">
                {results.map((result, index) => (
                  <div
                    key={`${result.type}-${result.id}-${index}`}
                    className="p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => handleResultClick(result)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-gray-400 mt-1">{getIcon(result.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-sm truncate">{result.title}</h4>
                          <Badge variant="secondary" className={`text-xs ${getTypeColor(result.type)}`}>
                            {getTypeLabel(result.type)}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 truncate">{result.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : query.length >= 2 ? (
              <div className="p-4 text-center text-gray-500">Nenhum resultado encontrado</div>
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
