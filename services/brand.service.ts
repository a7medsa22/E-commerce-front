import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"

export type Brand = {
  _id: string
  name: string
  slug: string
  image?: string
  createdAt: string
  updatedAt: string
}

export const brandService = {
  // جلب كل الماركات
  async getBrands(): Promise<Brand[]> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return [
        { _id: "brand1", name: "Apple", slug: "apple", createdAt: "", updatedAt: "" },
        { _id: "brand2", name: "Samsung", slug: "samsung", createdAt: "", updatedAt: "" },
        { _id: "brand3", name: "Nike", slug: "nike", createdAt: "", updatedAt: "" }
      ]
    }

    const { data } = await api.get('/brands')
    return data.data
  },

  // جلب ماركة واحدة
  async getBrand(id: string): Promise<Brand> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      throw new Error("Demo mode: Brand not found")
    }

    const { data } = await api.get(`/brands/${id}`)
    return data.data
  },

  // إنشاء ماركة جديدة (Admin only)
  async createBrand(brandData: Partial<Brand>): Promise<Brand> {
    const { data } = await api.post('/brands', brandData)
    return data.data
  },

  // تحديث ماركة (Admin only)
  async updateBrand(id: string, brandData: Partial<Brand>): Promise<Brand> {
    const { data } = await api.put(`/brands/${id}`, brandData)
    return data.data
  },

  // حذف ماركة (Admin only)
  async deleteBrand(id: string): Promise<void> {
    await api.delete(`/brands/${id}`)
  }
}
