"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, Package, ShoppingBag } from "lucide-react"
import { orderService, type OrderListItem, type OrderStatus } from "@/services/order.service"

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

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<"all" | OrderStatus>("all")

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      try {
        const data = await orderService.list()
        if (mounted) setOrders(data)
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesQuery =
        query.trim().length === 0 ||
        o.id.toLowerCase().includes(query.toLowerCase()) ||
        new Date(o.date).toLocaleDateString().includes(query)
      const matchesStatus = status === "all" || o.status === status
      return matchesQuery && matchesStatus
    })
  }, [orders, query, status])

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Your Orders</h1>
          <p className="text-muted-foreground">View and manage your past orders</p>
        </div>
        <Button asChild>
          <Link href="/products">
            Continue Shopping
            <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Label htmlFor="search">Search by order ID or date</Label>
              <Input
                id="search"
                placeholder="e.g., ORD-001 or 1/15/2024"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as any)}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="Processing">Processing</SelectItem>
                  <SelectItem value="Shipped">Shipped</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-5 w-40 bg-muted rounded" />
              </CardHeader>
              <CardContent className="flex justify-between">
                <div className="flex gap-4">
                  <div className="h-20 w-20 bg-muted rounded" />
                  <div className="space-y-2">
                    <div className="h-4 w-48 bg-muted rounded" />
                    <div className="h-4 w-32 bg-muted rounded" />
                  </div>
                </div>
                <div className="h-9 w-28 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="text-center">
          <CardContent className="p-8">
            <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No orders found</h2>
            <p className="text-muted-foreground mb-4">Try adjusting your filters or start shopping.</p>
            <Button asChild variant="outline">
              <Link href="/products">Shop Products</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((order) => (
            <Card key={order.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <span>{order.id}</span>
                </CardTitle>
                <Badge variant={statusBadgeVariant(order.status)}>{order.status}</Badge>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src={order.thumbnail || "/placeholder.svg?height=80&width=80&query=order%20thumbnail"}
                    alt={"Order " + order.id + " thumbnail"}
                    width={80}
                    height={80}
                    className="rounded-md object-cover border"
                  />
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Placed on {new Date(order.date).toLocaleDateString()}
                    </div>
                    <div className="mt-1">
                      <span className="font-semibold">${order.total.toFixed(2)}</span>{" "}
                      <span className="text-muted-foreground">• {order.items} items</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" asChild>
                    <Link href={`/orders/${encodeURIComponent(order.id)}`}>View details</Link>
                  </Button>
                  <Button asChild>
                    <Link href={`/orders/${encodeURIComponent(order.id)}#track`}>Track</Link>
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="text-sm text-muted-foreground">
                Need help? Contact support with your order ID.
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
