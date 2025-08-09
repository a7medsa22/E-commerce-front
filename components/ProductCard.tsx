"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Star } from "lucide-react"
import { Product } from "@/services/product.service"
import { cartService } from "@/services/cart.service"
import { wishlistService } from "@/services/wishlist.service"
import { toast } from "sonner"
import { useState } from "react"

interface ProductCardProps {
  product: Product
  showWishlist?: boolean
}

export default function ProductCard({ product, showWishlist = true }: ProductCardProps) {
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    try {
      await cartService.addToCart(product._id, 1)
      toast.success("تم إضافة المنتج إلى السلة", {
        description: product.title
      })
    } catch (error: any) {
      toast.error("فشل في إضافة المنتج إلى السلة", {
        description: error.message || "حدث خطأ غير متوقع"
      })
    } finally {
      setIsAddingToCart(false)
    }
  }

  const handleWishlistToggle = async () => {
    try {
      if (isWishlisted) {
        await wishlistService.removeFromWishlist(product._id)
        setIsWishlisted(false)
        toast.success("تم حذف المنتج من المفضلة")
      } else {
        await wishlistService.addToWishlist(product._id)
        setIsWishlisted(true)
        toast.success("تم إضافة المنتج إلى المفضلة")
      }
    } catch (error: any) {
      toast.error("فشل في تحديث المفضلة", {
        description: error.message || "حدث خطأ غير متوقع"
      })
    }
  }

  return (
    <Card className="group bg-white hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200">
      <Link href={`/products/${product._id}`}>
        <CardContent className="p-4">
          <div className="relative aspect-square mb-4">
            <Image
              src={product.imageCover || "/generic-product-display.png"}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/generic-product-display.png"
              }}
            />
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <Badge variant="destructive" className="text-white">
                  نفذ المخزون
                </Badge>
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {product.title}
            </h3>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600 ml-1">
                  {product.ratingsAverage.toFixed(1)}
                </span>
              </div>
              <span className="text-xs text-gray-500">
                ({product.ratingsQuantity} تقييم)
              </span>
            </div>
            
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.stock > 0 && (
                <span className="text-xs text-green-600">
                  متوفر ({product.stock})
                </span>
              )}
            </div>
            
            {product.category && (
              <div className="text-xs text-gray-500">
                {product.category.name}
              </div>
            )}
          </div>
        </CardContent>
      </Link>
      
      <CardFooter className="p-4 pt-0 space-y-2">
        <div className="flex gap-2 w-full">
          <Button
            size="sm"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={isAddingToCart || product.stock === 0}
          >
            <ShoppingCart className="h-4 w-4 ml-2" />
            {isAddingToCart ? "جاري الإضافة..." : "أضف للسلة"}
          </Button>
          
          {showWishlist && (
            <Button
              size="sm"
              variant={isWishlisted ? "default" : "outline"}
              onClick={handleWishlistToggle}
              className="px-3"
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
