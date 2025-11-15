"use client"

import { ShoppingBag, Search, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="animate-fade-in">
            <h1 className="font-serif text-2xl lg:text-3xl text-primary text-luxury-heading">CHRONOS</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-luxury">
            <a
              href="#"
              className="text-sm uppercase text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              Collections
            </a>
            <a
              href="#"
              className="text-sm uppercase text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              Heritage
            </a>
            <a
              href="#"
              className="text-sm uppercase text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              Boutiques
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-primary transition-colors duration-300"
            >
              <Search className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-primary transition-colors duration-300"
            >
              <User className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-primary transition-colors duration-300"
            >
              <ShoppingBag className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
