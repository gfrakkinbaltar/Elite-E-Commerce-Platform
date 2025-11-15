"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageGalleryProps {
  images: string[]
  selectedImage: number
  onSelectImage: (index: number) => void
}

export function ImageGallery({ images, selectedImage, onSelectImage }: ImageGalleryProps) {
  const [isZoomed, setIsZoomed] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMousePosition({ x, y })
  }

  return (
    <div className="flex gap-6">
      {/* Thumbnail Carousel - Left Side */}
      <div className="hidden lg:flex flex-col gap-4 w-24">
        <Button
          variant="ghost"
          size="icon"
          className="w-full h-10 text-muted-foreground hover:text-primary transition-colors"
          onClick={() => onSelectImage(Math.max(0, selectedImage - 1))}
          disabled={selectedImage === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => onSelectImage(index)}
              className={cn(
                "relative aspect-square rounded border-2 overflow-hidden transition-all duration-300",
                "hover:border-primary hover:scale-105",
                selectedImage === index ? "border-primary shadow-luxury" : "border-border opacity-60",
              )}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Product view ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="w-full h-10 text-muted-foreground hover:text-primary transition-colors"
          onClick={() => onSelectImage(Math.min(images.length - 1, selectedImage + 1))}
          disabled={selectedImage === images.length - 1}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Main Image */}
      <div className="flex-1 relative group">
        <div
          className={cn(
            "relative aspect-square rounded overflow-hidden bg-card transition-all duration-500",
            "shadow-luxury hover:shadow-luxury-hover",
            isZoomed && "cursor-zoom-out",
          )}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
        >
          <Image
            src={images[selectedImage] || "/placeholder.svg"}
            alt="Luxury timepiece"
            fill
            className={cn("object-cover transition-transform duration-700 ease-out", isZoomed && "scale-150")}
            style={
              isZoomed
                ? {
                    transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                  }
                : undefined
            }
            priority
          />

          {/* Zoom indicator */}
          <div
            className={cn(
              "absolute top-6 right-6 glass p-3 rounded-full transition-opacity duration-300",
              isZoomed ? "opacity-0" : "opacity-100",
            )}
          >
            <ZoomIn className="w-5 h-5 text-primary" />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex justify-center gap-2 mt-6">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => onSelectImage(index)}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                selectedImage === index ? "w-8 bg-primary" : "w-1 bg-muted-foreground/30",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
