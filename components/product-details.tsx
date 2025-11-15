"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, Ruler, Shield, Sparkles } from "lucide-react"
import { SizeRecommendationModal } from "@/components/size-recommendation-modal"
import { cn } from "@/lib/utils"

export function ProductDetails() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [showSizeModal, setShowSizeModal] = useState(false)
  const [price] = useState(24500)

  const sizes = ["38mm", "40mm", "42mm"]

  return (
    <div className="lg:sticky lg:top-32 space-y-8 animate-fade-in">
      {/* Brand & Title */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm uppercase tracking-widest text-primary text-luxury">Heritage Collection</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
            className={cn("transition-all duration-300", isFavorite && "text-primary")}
          >
            <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
          </Button>
        </div>

        <h1 className="font-serif text-4xl lg:text-5xl text-balance text-luxury-heading">
          Constellation Master Chronometer
        </h1>

        <p className="text-muted-foreground leading-relaxed text-luxury">
          A testament to precision and elegance, featuring a self-winding movement with Co-Axial escapement and
          certified Master Chronometer caliber.
        </p>
      </div>

      {/* Price with animated update */}
      <div className="py-6 border-y border-border">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-4xl text-primary">${price.toLocaleString()}</span>
          <span className="text-sm text-muted-foreground text-luxury">USD</span>
        </div>
      </div>

      {/* Size Selection */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm uppercase tracking-widest text-luxury">Case Size</label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSizeModal(true)}
            className="text-xs text-primary hover:text-primary/80 gap-2"
          >
            <Sparkles className="w-4 h-4" />
            AI Size Guide
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={cn(
                "py-4 rounded border-2 text-sm font-medium uppercase tracking-wide transition-all duration-300",
                "hover:border-primary hover:scale-105 hover:shadow-luxury",
                selectedSize === size
                  ? "border-primary bg-primary/10 text-primary shadow-luxury"
                  : "border-border text-foreground/70",
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4 py-6">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Shield className="w-5 h-5 text-primary" />
          <span className="text-luxury">5-Year International Warranty</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Ruler className="w-5 h-5 text-primary" />
          <span className="text-luxury">Complimentary Sizing & Adjustment</span>
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-4 border-t border-border pt-8">
        <h3 className="text-sm uppercase tracking-widest text-luxury">Specifications</h3>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground text-luxury">Movement</span>
            <span className="text-foreground text-luxury">Automatic Co-Axial</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-luxury">Power Reserve</span>
            <span className="text-foreground text-luxury">60 Hours</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-luxury">Water Resistance</span>
            <span className="text-foreground text-luxury">150m / 500ft</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground text-luxury">Material</span>
            <span className="text-foreground text-luxury">18K Gold / Sapphire</span>
          </div>
        </div>
      </div>

      <SizeRecommendationModal open={showSizeModal} onOpenChange={setShowSizeModal} />
    </div>
  )
}
