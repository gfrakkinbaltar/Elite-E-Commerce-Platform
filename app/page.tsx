"use client"

import { ProductHero } from "@/components/product-hero"
import { RecommendedProducts } from "@/components/recommended-products"
import { Header } from "@/components/header"

export default function LuxuryProductPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ProductHero />
      <RecommendedProducts />
    </main>
  )
}
