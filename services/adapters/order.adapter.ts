import type { OrderDetail, OrderItem, OrderListItem, OrderStatus } from "@/services/order.service"

function titleCase(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
}

function detectStatus(dto: any): OrderStatus {
  // Common e-commerce flags
  if (dto?.isCancelled) return "Cancelled"
  if (dto?.isDelivered) return "Delivered"
  if (dto?.isShipped) return "Shipped"
  if (dto?.isPaid) return "Shipped"

  // If backend sends a status string
  if (typeof dto?.status === "string") {
    const norm = titleCase(dto.status)
    if (["Processing", "Shipped", "Delivered", "Cancelled"].includes(norm)) {
      return norm as OrderStatus
    }
  }
  return "Processing"
}

function pickId(dto: any) {
  return dto?.id ?? dto?._id ?? ""
}

function pickDate(dto: any) {
  return dto?.date ?? dto?.createdAt ?? dto?.created_at ?? new Date().toISOString()
}

function pickEmail(dto: any) {
  return dto?.email ?? dto?.user?.email ?? ""
}

function mapCartItems(dto: any): OrderItem[] {
  // Supports either items[], cartItems[], or line_items[]
  const src = dto?.items ?? dto?.cartItems ?? dto?.line_items ?? []
  return src.map((it: any) => {
    const product = it?.product ?? it?.item ?? it
    const name = product?.name ?? product?.title ?? it?.name ?? "Item"
    const image =
      product?.imageCover ?? product?.image ?? product?.images?.[0] ?? it?.image ?? "/order-item.png"
    const price = Number(it?.price ?? product?.price ?? 0)
    const quantity = Number(it?.quantity ?? it?.qty ?? 1)
    const id = it?.id ?? it?._id ?? product?._id ?? name
    return { id, name, price, quantity, image }
  })
}

function computeTotals(dto: any, items: OrderItem[]) {
  const shipping = Number(dto?.shippingPrice ?? dto?.shipping ?? 0)
  const tax = Number(dto?.taxPrice ?? dto?.tax ?? 0)
  // Prefer explicit totals if present
  const subtotalExplicit = dto?.subtotal ?? dto?.itemsTotal ?? dto?.subTotal
  const subtotal =
    typeof subtotalExplicit === "number" ? subtotalExplicit : items.reduce((s, it) => s + it.price * it.quantity, 0)
  const total = Number(dto?.totalOrderPrice ?? dto?.total ?? subtotal + shipping + tax)
  return { subtotal, shipping, tax, total }
}

export function toOrderListItem(dto: any): OrderListItem {
  const id = pickId(dto)
  const date = pickDate(dto)
  const status = detectStatus(dto)
  const items = mapCartItems(dto)
  const count = items.reduce((n, it) => n + it.quantity, 0)
  const thumb = items[0]?.image
  const totals = computeTotals(dto, items)
  return {
    id,
    date,
    status,
    total: totals.total,
    items: count,
    thumbnail: thumb,
  }
}

export function toOrderDetail(dto: any): OrderDetail {
  // Some endpoints wrap in { message, data }
  const src = dto?.data ?? dto
  const id = pickId(src)
  const date = pickDate(src)
  const status = detectStatus(src)
  const items = mapCartItems(src)
  const { subtotal, shipping, tax, total } = computeTotals(src, items)

  const shippingAddress = src?.shippingAddress ??
    src?.address ?? {
      name: "",
      line1: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    }
  const billingAddress = src?.billingAddress ?? shippingAddress
  const email = pickEmail(src)

  return {
    id,
    date,
    status,
    items,
    subtotal,
    shipping,
    tax,
    total,
    shippingAddress,
    billingAddress,
    email,
  }
}
