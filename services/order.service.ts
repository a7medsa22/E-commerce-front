import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"
import { toOrderDetail, toOrderListItem } from "./adapters/order.adapter"

export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled"

export type OrderListItem = {
  id: string
  date: string // ISO
  status: OrderStatus
  total: number
  items: number
  thumbnail?: string
}

export type OrderItem = {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

export type Address = {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  zip: string
  country: string
  phone?: string
}

export type OrderDetail = {
  id: string
  date: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  shippingAddress: Address
  billingAddress: Address
  email: string
}

// Demo fallback from earlier
const DEMO: Record<string, OrderDetail> = {
  "ORD-001": {
    id: "ORD-001",
    date: "2024-01-15",
    status: "Delivered",
    items: [
      {
        id: "P-HEADPHONES",
        name: "Wireless Bluetooth Headphones",
        price: 129.99,
        quantity: 1,
        image: "/black-wireless-headphones.png",
      },
      { id: "P-MUG", name: "Premium Coffee Mug", price: 19.99, quantity: 1, image: "/premium-coffee-mug.png" },
      { id: "P-STAND", name: "Portable Laptop Stand", price: 49.99, quantity: 1, image: "/placeholder-7k0t8.png" },
    ],
    subtotal: 199.97,
    shipping: 0,
    tax: 16,
    total: 215.97,
    shippingAddress: {
      name: "John Doe",
      line1: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      country: "USA",
      phone: "+1 (555) 123-4567",
    },
    billingAddress: {
      name: "John Doe",
      line1: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      country: "USA",
    },
    email: "john@example.com",
  },
  "ORD-002": {
    id: "ORD-002",
    date: "2024-01-10",
    status: "Shipped",
    items: [
      { id: "P-WATCH", name: "Smart Fitness Watch", price: 99.99, quantity: 2, image: "/smart-fitness-watch.png" },
    ],
    subtotal: 199.98,
    shipping: 9.99,
    tax: 16,
    total: 225.97,
    shippingAddress: {
      name: "Jane Smith",
      line1: "456 Market Ave",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "USA",
      phone: "+1 (555) 987-6543",
    },
    billingAddress: {
      name: "Jane Smith",
      line1: "456 Market Ave",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "USA",
    },
    email: "jane@example.com",
  },
  "ORD-003": {
    id: "ORD-003",
    date: "2024-01-05",
    status: "Processing",
    items: [
      { id: "P-STAND", name: "Portable Laptop Stand", price: 79.99, quantity: 1, image: "/placeholder-7k0t8.png" },
    ],
    subtotal: 79.99,
    shipping: 9.99,
    tax: 6.4,
    total: 96.38,
    shippingAddress: {
      name: "Bob Johnson",
      line1: "789 Pine Rd",
      city: "Austin",
      state: "TX",
      zip: "73301",
      country: "USA",
      phone: "+1 (555) 222-3344",
    },
    billingAddress: {
      name: "Bob Johnson",
      line1: "789 Pine Rd",
      city: "Austin",
      state: "TX",
      zip: "73301",
      country: "USA",
    },
    email: "bob@example.com",
  },
}

export const orderService = {
  async list(): Promise<OrderListItem[]> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return Object.values(DEMO)
        .map((o) => ({
          id: o.id,
          date: o.date,
          status: o.status,
          total: o.total,
          items: o.items.reduce((n, it) => n + it.quantity, 0),
          thumbnail: o.items[0]?.image,
        }))
        .sort((a, b) => (a.date < b.date ? 1 : -1))
    }
    const { data } = await api.get("/orders")
    const arr = (data?.data ?? data?.orders ?? data?.docs ?? data) as any[]
    return (Array.isArray(arr) ? arr : []).map((dto) => toOrderListItem(dto))
  },

  async get(id: string): Promise<OrderDetail | null> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return DEMO[id] ?? null
    }
    const { data } = await api.get(`/orders/${encodeURIComponent(id)}`)
    return toOrderDetail(data)
  },

  // Stripe checkout session (user only)
  async createCheckoutSession(cartId: string): Promise<any> {
    const { data } = await api.get(`/orders/checkout-session/${encodeURIComponent(cartId)}`)
    return data
  },

  // Admin: mark paid/delivered
  async markPaid(id: string) {
    const { data } = await api.put(`/orders/${encodeURIComponent(id)}/pay`)
    return data
  },
  async markDelivered(id: string) {
    const { data } = await api.put(`/orders/${encodeURIComponent(id)}/deliver`)
    return data
  },
}
