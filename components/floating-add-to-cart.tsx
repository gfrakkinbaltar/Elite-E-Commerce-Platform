"use client"

import { useState, useEffect } from "react"
import { ShoppingBag, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function FloatingAddToCart() {
  const [isVisible, setIsVisible] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleAddToCart = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div
      className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-40 transition-all duration-500",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none",
      )}
    >
      <Button
        size="lg"
        onClick={handleAddToCart}
        disabled={isAdded}
        className={cn(
          "glass px-8 py-6 text-base uppercase tracking-widest shadow-luxury-hover",
          "hover:scale-105 transition-all duration-300",
          "border border-primary/20",
          isAdded && "bg-primary text-primary-foreground",
        )}
      >
        {isAdded ? (
          <>
            <Check className="w-5 h-5 mr-3" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag className="w-5 h-5 mr-3" />
            Add to Cart
          </>
        )}
      </Button>
    </div>
  )
}
