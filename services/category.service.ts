import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"

export type Category = {
  _id: string
  name: string
  slug: string
  image?: string
  createdAt: string
  updatedAt: string
}

export const categoryService = {
  // جلب كل الفئات
  async getCategories(): Promise<Category[]> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return [
        { _id: "cat1", name: "الإلكترونيات", slug: "electronics", createdAt: "", updatedAt: "" },
        { _id: "cat2", name: "الملابس", slug: "clothing", createdAt: "", updatedAt: "" },
        { _id: "cat3", name: "المنزل والحديقة", slug: "home-garden", createdAt: "", updatedAt: "" }
      ]
    }

    const { data } = await api.get('/categories')
    return data.data
  },

  // جلب فئة واحدة
  async getCategory(id: string): Promise<Category> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      throw new Error("Demo mode: Category not found")
    }

    const { data } = await api.get(`/categories/${id}`)
    return data.data
  },

  // إنشاء فئة جديدة (Admin only)
  async createCategory(categoryData: Partial<Category>): Promise<Category> {
    const { data } = await api.post('/categories', categoryData)
    return data.data
  },

  // تحديث فئة (Admin only)
  async updateCategory(id: string, categoryData: Partial<Category>): Promise<Category> {
    const { data } = await api.put(`/categories/${id}`, categoryData)
    return data.data
  },

  // حذف فئة (Admin only)
  async deleteCategory(id: string): Promise<void> {
    await api.delete(`/categories/${id}`)
  }
}
