"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash, List, Shield } from "lucide-react"
import Link from "next/link"
import { type Category, getCategories, deleteCategory } from "@/lib/db"
import { useAuth } from "@/contexts/auth-context"

export default function CategoriasPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const { isAdmin } = useAuth()

  useEffect(() => {
    setCategories(getCategories())
  }, [])

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta categoria?")) {
      deleteCategory(id)
      setCategories(categories.filter((cat) => cat.id !== id))
    }
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl flex items-center gap-2 text-sesi-blue">
              <List className="h-6 w-6" />
              Categorias
            </CardTitle>
            <CardDescription>
              {isAdmin 
                ? "Gerencie as categorias da competicao" 
                : "Visualize as categorias da competicao"
              }
            </CardDescription>
          </div>
          {isAdmin && (
            <Link href="/categorias/novo">
              <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                <Plus className="mr-2 h-4 w-4" />
                Nova Categoria
              </Button>
            </Link>
          )}
        </CardHeader>
        <CardContent>
          {categories.length === 0 ? (
            <div className="text-center py-10">
              <List className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-muted-foreground mb-4">Nenhuma categoria cadastrada ainda.</p>
              {isAdmin && (
                <Link href="/categorias/novo">
                  <Button className="bg-sesi-blue hover:bg-sesi-lightBlue">
                    <Plus className="mr-2 h-4 w-4" />
                    Cadastrar Primeira Categoria
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Descricao</TableHead>
                  {isAdmin && <TableHead>Acoes</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell>{category.description || "-"}</TableCell>
                    {isAdmin && (
                      <TableCell>
                        <div className="flex space-x-2">
                          <Link href={`/categorias/editar/${category.id}`}>
                            <Button variant="outline" size="sm" className="border-sesi-blue text-sesi-blue hover:bg-sesi-blue hover:text-white">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(category.id)} className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {!isAdmin && categories.length > 0 && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
                <Shield className="h-4 w-4" />
                Para cadastrar ou editar categorias, faca login como administrador.
              </p>
              <Link href="/admin/login">
                <Button variant="outline" size="sm" className="mt-2">
                  Fazer Login
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
