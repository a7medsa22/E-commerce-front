import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"

export type CartItem = {
  _id: string
  product: {
    _id: string
    title: string
    price: number
    imageCover: string
    stock: number
  }
  quantity: number
  price: number
}

export type Cart = {
  _id: string
  user: string
  items: CartItem[]
  totalPrice: number
  totalQuantity: number
  createdAt: string
  updatedAt: string
}

export const cartService = {
  // جلب سلة التسوق
  async getCart(): Promise<Cart> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return {
        _id: "demo-cart",
        user: "demo-user",
        items: [],
        totalPrice: 0,
        totalQuantity: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    }

    const { data } = await api.get('/cart')
    return data.data
  },

  // إضافة منتج للسلة
  async addToCart(productId: string, quantity: number = 1): Promise<Cart> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return this.getCart()
    }

    const { data } = await api.post('/cart/add', {
      productId,
      quantity
    })
    return data.data
  },

  // تحديث كمية منتج في السلة
  async updateCartItem(itemId: string, quantity: number): Promise<Cart> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return this.getCart()
    }

    const { data } = await api.put('/cart/update', {
      itemId,
      quantity
    })
    return data.data
  },

  // حذف منتج من السلة
  async removeFromCart(productId: string): Promise<Cart> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return this.getCart()
    }

    const { data } = await api.delete(`/cart/remove/${productId}`)
    return data.data
  },

  // تفريغ السلة
  async clearCart(): Promise<void> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return
    }

    await api.delete('/cart/clear')
  }
}
