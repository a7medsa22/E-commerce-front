"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AmazonHeader } from "@/components/amazon-header"
import ProductCard, { type AmazonishProduct } from "@/components/product-card"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

const heroImages = ["/electronics-sale-banner.png", "/home-kitchen-banner.png", "/deals-of-the-day.png"]

const featured: AmazonishProduct[] = Array.from({ length: 8 }).map((_, i) => ({
  id: "f-" + (i + 1),
  name: ["Noise Cancelling Headphones", "4K Smart TV", "Espresso Machine", "Robot Vacuum"][i % 4],
  price: [149.99, 799.99, 249.99, 199.99][i % 4],
  originalPrice: [199.99, 999.99, 349.99, 279.99][i % 4],
  rating: [4.7, 4.4, 4.5, 4.2][i % 4],
  reviews: [2201, 143, 812, 412][i % 4],
  image: `/placeholder.svg?height=600&width=600&query=${["headphones", "4k%20tv", "espresso", "vacuum"][i % 4]}`,
  prime: i % 2 === 0,
}))

const bestSellers: AmazonishProduct[] = Array.from({ length: 12 }).map((_, i) => ({
  id: "b-" + (i + 1),
  name: ["Portable SSD", "Bluetooth Speaker", "Air Fryer", "Yoga Mat"][i % 4],
  price: [89.99, 59.99, 129.99, 24.99][i % 4],
  originalPrice: [119.99, 79.99, 179.99, 29.99][i % 4],
  rating: [4.6, 4.3, 4.5, 4.4][i % 4],
  reviews: [980, 312, 1540, 210][i % 4],
  image: `/placeholder.svg?height=600&width=600&query=${["ssd", "speaker", "air%20fryer", "yoga%20mat"][i % 4]}`,
  prime: true,
}))

const recommended: AmazonishProduct[] = Array.from({ length: 8 }).map((_, i) => ({
  id: "r-" + (i + 1),
  name: ["Gaming Mouse", "Mechanical Keyboard", "Desk Lamp", "USB Mic"][i % 4],
  price: [39.99, 79.99, 29.99, 99.99][i % 4],
  originalPrice: [49.99, 99.99, 34.99, 129.99][i % 4],
  rating: [4.2, 4.6, 4.1, 4.0][i % 4],
  reviews: [812, 534, 209, 140][i % 4],
  image: `/placeholder.svg?height=600&width=600&query=${["gaming%20mouse", "keyboard", "desk%20lamp", "microphone"][i % 4]}`,
  prime: i % 3 !== 0,
}))

export default function HomePage() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="bg-[#eaeded]">
      <AmazonHeader />
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[40vw] min-h-[220px] max-h-[460px]">
          {heroImages.map((src, i) => (
            <Image
              key={src}
              src={src || "/placeholder.svg"}
              alt={"Hero " + (i + 1)}
              fill
              priority={i === 0}
              className={cn("object-cover transition-opacity duration-700", i === idx ? "opacity-100" : "opacity-0")}
            />
          ))}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={cn("h-2 w-2 rounded-full", i === idx ? "bg-primary" : "bg-white/50")}
                aria-label={"Go to slide " + (i + 1)}
              />
            ))}
          </div>
        </div>

        {/* Floating tiles row */}
        <div className="container mx-auto px-4 -mt-20 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Gaming accessories", query: "gaming%20setup", href: "/products?category=Electronics" },
              { title: "Refresh your space", query: "home%20decor", href: "/products?category=Home" },
              { title: "Top Deals", query: "deals%20and%20offers", href: "/products?deal=true" },
              { title: "Beauty picks", query: "beauty%20products", href: "/products?category=Beauty" },
            ].map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="bg-white rounded-md p-4 shadow hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold mb-3">{tile.title}</h3>
                <div className="relative aspect-[4/3]">
                  <Image
                    src={`/abstract-geometric-shapes.png?height=600&width=800&query=${tile.query}`}
                    alt={tile.title}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <span className="mt-3 inline-block text-sm text-primary hover:underline">Shop now</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container mx-auto px-4 py-8">
        <Card className="bg-white p-4">
          <h2 className="text-xl font-semibold mb-4">Featured Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Card>
      </section>

      {/* Best Sellers */}
      <section className="container mx-auto px-4 pb-8">
        <Card className="bg-white p-4">
          <h2 className="text-xl font-semibold mb-4">Best Sellers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Card>
      </section>

      {/* Recommended */}
      <section className="container mx-auto px-4 pb-12">
        <Card className="bg-white p-4">
          <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
            {recommended.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Card>
      </section>
    </div>
  )
}
