"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronUp, ChevronDown, Plus, Trash2, Play, Pause, ImageIcon, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export interface BannerItem {
  id: string
  type: "image" | "video"
  url: string
  title: string
}

const BANNERS_KEY = "cxfog_banners"

const defaultBanners: BannerItem[] = [
  {
    id: "default-1",
    type: "image",
    url: "/images/edital-3-cxfog.jpg",
    title: "Edital 3a CXFOG - Caxias Foguetes 2026"
  }
]

export function getBanners(): BannerItem[] {
  if (typeof window === "undefined") return defaultBanners
  const stored = localStorage.getItem(BANNERS_KEY)
  if (stored) {
    const parsed = JSON.parse(stored)
    return parsed.length > 0 ? parsed : defaultBanners
  }
  return defaultBanners
}

export function saveBanners(banners: BannerItem[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(BANNERS_KEY, JSON.stringify(banners))
}

export default function BannerCarousel() {
  const [banners, setBanners] = useState<BannerItem[]>(defaultBanners)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [newBanner, setNewBanner] = useState({ type: "image" as "image" | "video", url: "", title: "" })
  const { isAdmin } = useAuth()

  useEffect(() => {
    setBanners(getBanners())
  }, [])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % banners.length)
  }, [banners.length])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)
  }, [banners.length])

  // Auto-play carousel
  useEffect(() => {
    if (!isPlaying || banners.length <= 1) return
    const interval = setInterval(goToNext, 5000)
    return () => clearInterval(interval)
  }, [isPlaying, banners.length, goToNext])

  const handleAddBanner = () => {
    if (!newBanner.url.trim()) return
    
    const banner: BannerItem = {
      id: crypto.randomUUID(),
      type: newBanner.type,
      url: newBanner.url.trim(),
      title: newBanner.title.trim() || "Banner sem titulo"
    }
    
    const updatedBanners = [...banners, banner]
    setBanners(updatedBanners)
    saveBanners(updatedBanners)
    setNewBanner({ type: "image", url: "", title: "" })
    setDialogOpen(false)
  }

  const handleRemoveBanner = (id: string) => {
    if (banners.length <= 1) {
      alert("Voce deve manter pelo menos um banner")
      return
    }
    const updatedBanners = banners.filter((b) => b.id !== id)
    setBanners(updatedBanners)
    saveBanners(updatedBanners)
    if (currentIndex >= updatedBanners.length) {
      setCurrentIndex(0)
    }
  }

  const currentBanner = banners[currentIndex]

  return (
    <div className="relative w-full overflow-hidden rounded-lg shadow-lg">
      {/* Banner Display */}
      <div className="relative aspect-[16/9] md:aspect-[21/9] bg-black">
        {currentBanner?.type === "image" ? (
          <Image
            src={currentBanner.url}
            alt={currentBanner.title}
            fill
            className="object-contain"
            priority
          />
        ) : (
          <video
            key={currentBanner?.id}
            src={currentBanner?.url}
            className="w-full h-full object-contain"
            autoPlay
            loop
            muted
            playsInline
          />
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        {/* Banner title */}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white text-lg md:text-xl font-semibold drop-shadow-lg">
            {currentBanner?.title}
          </p>
        </div>
      </div>

      {/* Navigation Controls */}
      {banners.length > 1 && (
        <>
          {/* Vertical Navigation Arrows */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={goToPrev}
              className="bg-white/80 hover:bg-white shadow-lg"
            >
              <ChevronUp className="h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={goToNext}
              className="bg-white/80 hover:bg-white shadow-lg"
            >
              <ChevronDown className="h-5 w-5" />
            </Button>
          </div>

          {/* Vertical Dots Indicator */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          {/* Play/Pause Button */}
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute top-4 right-4 bg-white/80 hover:bg-white shadow-lg"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
        </>
      )}

      {/* Admin Controls */}
      {isAdmin && (
        <div className="absolute top-4 left-4 flex gap-2">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-green-600 hover:bg-green-700 shadow-lg">
                <Plus className="h-4 w-4 mr-1" />
                Adicionar
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Banner</DialogTitle>
                <DialogDescription>
                  Adicione uma nova imagem ou video ao carrossel
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Tipo de Midia</Label>
                  <RadioGroup
                    value={newBanner.type}
                    onValueChange={(value: "image" | "video") => setNewBanner({ ...newBanner, type: value })}
                    className="flex gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="image" id="type-image" />
                      <Label htmlFor="type-image" className="flex items-center gap-1 cursor-pointer">
                        <ImageIcon className="h-4 w-4" />
                        Imagem
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="video" id="type-video" />
                      <Label htmlFor="type-video" className="flex items-center gap-1 cursor-pointer">
                        <Video className="h-4 w-4" />
                        Video
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="banner-url">URL da {newBanner.type === "image" ? "Imagem" : "Video"}</Label>
                  <Input
                    id="banner-url"
                    placeholder={newBanner.type === "image" ? "https://exemplo.com/imagem.jpg" : "https://exemplo.com/video.mp4"}
                    value={newBanner.url}
                    onChange={(e) => setNewBanner({ ...newBanner, url: e.target.value })}
                  />
                  <p className="text-xs text-muted-foreground">
                    Cole a URL direta da {newBanner.type === "image" ? "imagem" : "video"}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="banner-title">Titulo (opcional)</Label>
                  <Input
                    id="banner-title"
                    placeholder="Titulo do banner"
                    value={newBanner.title}
                    onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                  />
                </div>

                <Button onClick={handleAddBanner} className="w-full bg-sesi-blue hover:bg-sesi-lightBlue">
                  Adicionar Banner
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {banners.length > 1 && (
            <Button
              size="sm"
              variant="destructive"
              onClick={() => handleRemoveBanner(currentBanner.id)}
              className="shadow-lg"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Remover
            </Button>
          )}
        </div>
      )}

      {/* Counter */}
      {banners.length > 1 && (
        <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
          {currentIndex + 1} / {banners.length}
        </div>
      )}
    </div>
  )
}
