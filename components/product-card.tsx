"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Zap } from "lucide-react"
import { StarRating } from "./star-rating"
import { toast } from "sonner"

export type AmazonishProduct = {
  id: string | number
  name: string
  image: string
  price: number
  originalPrice?: number
  rating?: number
  reviews?: number
  prime?: boolean
}

export default function ProductCard({
  product = {
    id: "demo",
    name: "Sample Product",
    image: "/generic-product-display.png",
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.2,
    reviews: 120,
    prime: true,
  },
}: {
  product?: AmazonishProduct
}) {
  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0

  return (
    <Card className="group bg-white hover:shadow-md transition-shadow overflow-hidden">
      <Link href={`/products/${product.id}`}>
        <CardContent className="p-3">
          <div className="relative aspect-square">
            <Image
              src={product.image || "/placeholder.svg?height=600&width=600&query=product"}
              alt={product.name}
              fill
              className="object-contain"
            />
          </div>
          <div className="mt-3 space-y-1">
            <div className="text-sm line-clamp-2 group-hover:underline">{product.name}</div>
            <div className="flex items-center gap-2">
              <StarRating value={product.rating ?? 0} />
              <span className="text-xs text-muted-foreground">({product.reviews ?? 0})</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold">${product.price.toFixed(2)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-xs text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    -{discount}%
                  </Badge>
                </>
              )}
            </div>
            {product.prime && (
              <div className="text-xs text-green-600 font-medium" aria-label="Fast shipping eligible">
                Fast shipping eligible
              </div>
            )}
          </div>
        </CardContent>
      </Link>
      <CardFooter className="grid grid-cols-2 gap-2 p-3 pt-0">
        <Button
          size="sm"
          className="col-span-1"
          onClick={() => toast.success("Added to cart", { description: product.name })}
        >
          <ShoppingCart className="h-4 w-4 mr-1.5" />
          Add to Cart
        </Button>
        <Button
          size="sm"
          variant="secondary"
          className="col-span-1"
          onClick={() => toast("Proceeding to checkout", { description: product.name })}
        >
          <Zap className="h-4 w-4 mr-1.5" />
          Buy Now
        </Button>
      </CardFooter>
    </Card>
  )
}
