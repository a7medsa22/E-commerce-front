"use client"

import { useMemo } from "react"
import { useParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ProductGallery from "@/components/product-gallery"
import { StarRating } from "@/components/star-rating"
import ReviewList from "@/components/review-list"
import AmazonHeader from "@/components/amazon-header"
import { toast } from "sonner"

const all = Array.from({ length: 16 }).map((_, i) => {
  const id = (i + 1).toString()
  const name = ["Wireless Bluetooth Headphones", "Smart Fitness Watch", "Portable Laptop Stand", "Charging Pad"][i % 4]
  const imageBase = ["headphones", "fitness%20watch", "laptop%20stand", "pad"][i % 4]
  const price = [99.99, 199.99, 49.99, 29.99][i % 4]
  const originalPrice = [129.99, 249.99, 69.99, 39.99][i % 4]
  const rating = [4.5, 4.8, 4.3, 4.6][i % 4]
  const reviews = [128, 89, 156, 203][i % 4]
  const images = [
    `/placeholder.svg?height=1000&width=1000&query=${imageBase}%20front`,
    `/placeholder.svg?height=1000&width=1000&query=${imageBase}%20side`,
    `/placeholder.svg?height=1000&width=1000&query=${imageBase}%20close%20up`,
    `/placeholder.svg?height=1000&width=1000&query=${imageBase}%20in%20use`,
  ]
  return { id, name, price, originalPrice, rating, reviews, images }
})

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = useMemo(() => all.find((p) => p.id === id) ?? all[0], [id])

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0

  return (
    <div className="bg-[#eaeded] min-h-screen">
      <AmazonHeader />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Gallery */}
          <div className="lg:col-span-5">
            <Card className="p-4 bg-white">
              <ProductGallery images={product.images} />
            </Card>
          </div>

          {/* Details */}
          <div className="lg:col-span-4">
            <Card className="p-4 bg-white space-y-2">
              <h1 className="text-xl font-semibold">{product.name}</h1>
              <div className="flex items-center gap-2">
                <StarRating value={product.rating} />
                <span className="text-sm text-muted-foreground">({product.reviews} ratings)</span>
              </div>
              <div className="mt-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                      <span className="text-sm text-green-600 font-medium">Save {discount}%</span>
                    </>
                  )}
                </div>
                <div className="text-sm text-green-600 mt-1">Fast shipping eligible</div>
              </div>
              <ul className="text-sm list-disc pl-5 mt-3 space-y-1 text-muted-foreground">
                <li>High-quality materials</li>
                <li>1-year limited warranty</li>
                <li>30-day returns</li>
              </ul>
            </Card>
          </div>

          {/* Buy box */}
          <div className="lg:col-span-3">
            <Card className="p-4 bg-white space-y-3">
              <div>
                <div className="text-sm text-muted-foreground">Price</div>
                <div className="text-2xl font-bold">${product.price.toFixed(2)}</div>
                {product.originalPrice > product.price && (
                  <div className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</div>
                )}
              </div>
              <Button className="w-full" onClick={() => toast.success("Added to cart", { description: product.name })}>
                Add to Cart
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => toast("Proceeding to checkout", { description: product.name })}
              >
                Buy Now
              </Button>
              <div className="text-xs text-muted-foreground">
                Ships from and sold by ShopEase. Gift options available at checkout.
              </div>
            </Card>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-6">
          <Card className="p-4 bg-white">
            <ReviewList />
          </Card>
        </div>
      </main>
    </div>
  )
}
