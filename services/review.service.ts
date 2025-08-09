import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"

export type Review = {
  _id: string
  user: {
    _id: string
    firstName: string
    lastName: string
    image?: string
  }
  product: string
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
}

export type CreateReviewData = {
  productId: string
  rating: number
  comment: string
}

export const reviewService = {
  // جلب تقارير منتج
  async getProductReviews(productId: string): Promise<Review[]> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return [
        {
          _id: "rev1",
          user: {
            _id: "user1",
            firstName: "أحمد",
            lastName: "محمد",
            image: "/placeholder-user.jpg"
          },
          product: productId,
          rating: 5,
          comment: "منتج ممتاز وجودة عالية!",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]
    }

    const { data } = await api.get(`/reviews?product=${productId}`)
    return data.data
  },

  // إنشاء تقرير جديد
  async createReview(reviewData: CreateReviewData): Promise<Review> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      throw new Error("Demo mode: Cannot create reviews")
    }

    const { data } = await api.post('/reviews', reviewData)
    return data.data
  },

  // تحديث تقرير
  async updateReview(reviewId: string, reviewData: Partial<CreateReviewData>): Promise<Review> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      throw new Error("Demo mode: Cannot update reviews")
    }

    const { data } = await api.put(`/reviews/${reviewId}`, reviewData)
    return data.data
  },

  // حذف تقرير
  async deleteReview(reviewId: string): Promise<void> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return
    }

    await api.delete(`/reviews/${reviewId}`)
  },

  // جلب تقرير واحد
  async getReview(reviewId: string): Promise<Review> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      throw new Error("Demo mode: Review not found")
    }

    const { data } = await api.get(`/reviews/${reviewId}`)
    return data.data
  }
}
