"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { AlertCircle, ArrowLeft, CheckCircle2, Home, Package, Truck } from "lucide-react"
import { orderService, type OrderDetail, type OrderStatus } from "@/services/order.service"

function statusBadgeVariant(status: OrderStatus): "default" | "secondary" | "outline" | "destructive" {
  switch (status) {
    case "Delivered":
      return "default"
    case "Shipped":
      return "secondary"
    case "Processing":
      return "outline"
    case "Cancelled":
      return "destructive"
  }
}

function currency(n: number) {
  return `$${n.toFixed(2)}`
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      try {
        const data = await orderService.get(id)
        if (mounted) setOrder(data)
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [id])

  const steps = useMemo(
    () =>
      order
        ? [
            { key: "placed", label: "Order placed", icon: CheckCircle2, active: true },
            {
              key: "processing",
              label: "Processing",
              icon: Package,
              active: ["Processing", "Shipped", "Delivered"].includes(order.status),
            },
            { key: "shipped", label: "Shipped", icon: Truck, active: ["Shipped", "Delivered"].includes(order.status) },
            { key: "delivered", label: "Delivered", icon: Home, active: order.status === "Delivered" },
          ]
        : [],
    [order],
  )

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-3xl mx-auto animate-pulse">
          <CardHeader>
            <div className="h-6 w-40 bg-muted rounded" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-10 bg-muted rounded" />
              ))}
            </div>
            <div className="h-40 bg-muted rounded" />
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Order not found</h1>
            <p className="text-muted-foreground mb-6">We couldn&apos;t find an order with ID {id}.</p>
            <div className="flex gap-2 justify-center">
              <Button asChild variant="outline">
                <Link href="/orders">Back to orders</Link>
              </Button>
              <Button asChild>
                <Link href="/products">Shop now</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <Button asChild variant="ghost" className="gap-2">
          <Link href="/orders">
            <ArrowLeft className="h-4 w-4" />
            Back to orders
          </Link>
        </Button>
        <div className="text-sm text-muted-foreground">Order date: {new Date(order.date).toLocaleDateString()}</div>
      </div>

      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <CardTitle className="text-2xl">Order {order.id}</CardTitle>
          <Badge className="w-fit" variant={statusBadgeVariant(order.status)}>
            {order.status}
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-6">
          {/* Progress */}
          <div id="track" className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {steps.map((s, idx) => (
              <div key={s.key} className="flex flex-col items-start">
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-md border ${
                    s.active ? "bg-green-50 border-green-200" : "bg-muted"
                  }`}
                >
                  <s.icon className={`h-5 w-5 ${s.active ? "text-green-600" : "text-muted-foreground"}`} />
                  <span className={s.active ? "text-green-700 font-medium" : "text-muted-foreground"}>{s.label}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden sm:block ml-5 h-4 border-l border-dashed border-muted-foreground/40" />
                )}
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Items</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Image
                        src={item.image || "/placeholder.svg?height=64&width=64&query=order%20item"}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="rounded-md border object-cover"
                      />
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">Qty {item.quantity}</div>
                      </div>
                    </div>
                    <div className="text-right font-medium">{currency(item.price * item.quantity)}</div>
                  </div>
                ))}
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span className="font-medium">{currency(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span className="font-medium">{order.shipping === 0 ? "Free" : currency(order.shipping)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span className="font-medium">{currency(order.tax)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span className="text-green-600">{currency(order.total)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button variant="outline">Download invoice</Button>
                {["Shipped", "Delivered"].includes(order.status) && <Button>Track package</Button>}
              </CardFooter>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Shipping address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 text-sm">
                  <div className="font-medium">{order.shippingAddress.name}</div>
                  <div>{order.shippingAddress.line1}</div>
                  {order.shippingAddress.line2 && <div>{order.shippingAddress.line2}</div>}
                  <div>
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
                  </div>
                  <div>{order.shippingAddress.country}</div>
                  {order.shippingAddress.phone && (
                    <div className="text-muted-foreground">{order.shippingAddress.phone}</div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Billing address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 text-sm">
                  <div className="font-medium">{order.billingAddress.name}</div>
                  <div>{order.billingAddress.line1}</div>
                  {order.billingAddress.line2 && <div>{order.billingAddress.line2}</div>}
                  <div>
                    {order.billingAddress.city}, {order.billingAddress.state} {order.billingAddress.zip}
                  </div>
                  <div>{order.billingAddress.country}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <div className="text-muted-foreground">We&apos;ll send updates to</div>
                  <div className="font-medium">{order.email}</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
