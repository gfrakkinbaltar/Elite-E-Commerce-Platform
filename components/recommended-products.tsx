"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const products = [
  {
    id: 1,
    name: "Heritage Diver 300M",
    collection: "Ocean Series",
    price: 18900,
    image: "/luxury-dive-watch-on-blue-background.jpg",
  },
  {
    id: 2,
    name: "Moonphase Elegance",
    collection: "Celestial Collection",
    price: 32500,
    image: "/luxury-moonphase-watch-on-dark-background.jpg",
  },
  {
    id: 3,
    name: "Grand Tourbillon",
    collection: "Haute Horlogerie",
    price: 89000,
    image: "/luxury-tourbillon-watch-skeleton-dial.jpg",
  },
  {
    id: 4,
    name: "Pilot's Chronograph",
    collection: "Aviation Series",
    price: 21500,
    image: "/luxury-pilot-chronograph-watch.jpg",
  },
]

export function RecommendedProducts() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="py-20 px-6 lg:px-12 border-t border-border">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-sm uppercase tracking-widest text-primary text-luxury">Curated for You</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-luxury-heading">Recommended Timepieces</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-luxury">
            Explore our handpicked selection of exceptional watches that complement your taste
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group relative animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Product Card */}
              <div className="relative overflow-hidden rounded bg-card shadow-luxury hover:shadow-luxury-hover transition-all duration-500">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className={cn(
                      "object-cover transition-all duration-700 ease-out",
                      hoveredId === product.id && "scale-110",
                    )}
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent",
                      "transition-opacity duration-500",
                      hoveredId === product.id ? "opacity-100" : "opacity-0",
                    )}
                  />

                  {/* Hover Content */}
                  <div
                    className={cn(
                      "absolute inset-0 flex flex-col justify-end p-6 transition-all duration-500",
                      hoveredId === product.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none",
                    )}
                  >
                    <Button className="w-full uppercase tracking-widest text-xs" size="sm">
                      Discover
                    </Button>
                  </div>

                  {/* Favorite Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "absolute top-4 right-4 glass rounded-full transition-all duration-300",
                      "hover:bg-primary hover:text-primary-foreground",
                    )}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-2">
                  <div className="text-xs uppercase tracking-widest text-primary text-luxury">{product.collection}</div>
                  <h3 className="font-serif text-xl text-pretty">{product.name}</h3>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-serif text-2xl text-primary">${product.price.toLocaleString()}</span>
                    <span className="text-xs text-muted-foreground text-luxury">USD</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Button
            variant="outline"
            size="lg"
            className="uppercase tracking-widest border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
          >
            Explore All Collections
          </Button>
        </div>
      </div>
    </section>
  )
}
