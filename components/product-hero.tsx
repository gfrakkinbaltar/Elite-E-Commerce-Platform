"use client"

import { useState, useEffect } from "react"
import { ImageGallery } from "@/components/image-gallery"
import { ProductDetails } from "@/components/product-details"
import { FloatingAddToCart } from "@/components/floating-add-to-cart"

export function ProductHero() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const images = [
    "/luxury-designer-watch-face-close-up-on-black-backg.jpg",
    "/luxury-watch-side-angle-showing-crown-and-bracelet.jpg",
    "/luxury-watch-back-showing-transparent-movement.jpg",
    "/luxury-watch-on-wrist-lifestyle-shot.jpg",
    "/luxury-watch-clasp-and-bracelet-detail.jpg",
  ]

  return (
    <section className="pt-32 pb-20 px-6 lg:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div
          className={`grid lg:grid-cols-[60%_40%] gap-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Image Gallery - 60% */}
          <ImageGallery images={images} selectedImage={selectedImage} onSelectImage={setSelectedImage} />

          {/* Product Details - 40% */}
          <ProductDetails />
        </div>
      </div>

      <FloatingAddToCart />
    </section>
  )
}
