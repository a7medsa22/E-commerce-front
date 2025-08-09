import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"

export type Product = {
  _id: string
  title: string
  description: string
  price: number
  imageCover: string
  images: string[]
  category: {
    _id: string
    name: string
  }
  brand: {
    _id: string
    name: string
  }
  ratingsAverage: number
  ratingsQuantity: number
  stock: number
  sold: number
  createdAt: string
  updatedAt: string
}

export type ProductFilters = {
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  search?: string
  sort?: string
}

export type ProductResponse = {
  data: Product[]
  paginationResulte: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    hasNextPage: boolean
    hasPrevPage: boolean
    nextPage: number | null
    prevPage: number | null
  }
}

export const productService = {
  // جلب المنتجات مع الفلاتر والتصفح
  async getProducts(filters: ProductFilters = {}, page: number = 1, limit: number = 10): Promise<ProductResponse> {
    if (DEMO_MODE) {
      // Demo data fallback
      await new Promise((r) => setTimeout(r, 500))
      return {
        data: [],
        paginationResulte: {
          currentPage: page,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: limit,
          hasNextPage: false,
          hasPrevPage: false,
          nextPage: null,
          prevPage: null
        }
      }
    }

    const params = new URLSearchParams()
    params.append('page', page.toString())
    params.append('limit', limit.toString())

    if (filters.category) params.append('category', filters.category)
    if (filters.brand) params.append('brand', filters.brand)
    if (filters.minPrice) params.append('price[gte]', filters.minPrice.toString())
    if (filters.maxPrice) params.append('price[lte]', filters.maxPrice.toString())
    if (filters.rating) params.append('ratingsAverage[gte]', filters.rating.toString())
    if (filters.search) params.append('title[regex]', filters.search)
    if (filters.search) params.append('title[options]', 'i')
    if (filters.sort) params.append('sort', filters.sort)

    const { data } = await api.get(`/products?${params.toString()}`)
    return data
  },

  // جلب منتج واحد
  async getProduct(id: string): Promise<Product> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      throw new Error("Demo mode: Product not found")
    }

    const { data } = await api.get(`/products/${id}`)
    return data.data
  },

  // إنشاء منتج جديد (Admin only)
  async createProduct(productData: Partial<Product>): Promise<Product> {
    const { data } = await api.post('/products', productData)
    return data.data
  },

  // تحديث منتج (Admin only)
  async updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
    const { data } = await api.put(`/products/${id}`, productData)
    return data.data
  },

  // حذف منتج (Admin only)
  async deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`)
  }
}
