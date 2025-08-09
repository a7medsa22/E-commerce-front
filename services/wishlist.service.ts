import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"
import { Product } from "./product.service"

export type WishlistItem = {
  _id: string
  product: Product
  createdAt: string
}

export const wishlistService = {
  // جلب المفضلة
  async getWishlist(): Promise<WishlistItem[]> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return []
    }

    const { data } = await api.get('/users/wishlist')
    return data.data
  },

  // إضافة منتج للمفضلة
  async addToWishlist(productId: string): Promise<void> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return
    }

    await api.post('/users/wishlist', { productId })
  },

  // حذف منتج من المفضلة
  async removeFromWishlist(productId: string): Promise<void> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return
    }

    await api.delete(`/users/wishlist/${productId}`)
  },

  // التحقق من وجود منتج في المفضلة
  async isInWishlist(productId: string): Promise<boolean> {
    if (DEMO_MODE) {
      return false
    }

    try {
      const wishlist = await this.getWishlist()
      return wishlist.some(item => item.product._id === productId)
    } catch (error) {
      return false
    }
  }
}
