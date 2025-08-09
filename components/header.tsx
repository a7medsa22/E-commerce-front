"use client"

import { useState } from "react"
import { Search, ShoppingCart, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

export function Header() {
  const { user } = useAuth()
  const [searchFocused, setSearchFocused] = useState(false)
  const [cartHovered, setCartHovered] = useState(false)

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="flex h-14 items-center gap-4 px-4">
        <SidebarTrigger className="hover:scale-110 transition-transform" />

        <div className="flex-1 flex items-center gap-4 max-w-2xl">
          <div className={`relative flex-1 transition-all duration-300 ${searchFocused ? "scale-105" : "scale-100"}`}>
            <Search
              className={`absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors ${
                searchFocused ? "text-blue-500" : ""
              }`}
            />
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-8 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="hover:scale-110 transition-all duration-200"
            asChild
            onMouseEnter={() => setCartHovered(true)}
            onMouseLeave={() => setCartHovered(false)}
          >
            <Link href="/cart">
              <div className="relative">
                <ShoppingCart
                  className={`h-5 w-5 transition-all duration-200 ${cartHovered ? "text-blue-600 scale-110" : ""}`}
                />
                <Badge
                  className={`absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs transition-all duration-200 ${
                    cartHovered ? "scale-125 bg-blue-600" : ""
                  }`}
                >
                  3
                </Badge>
              </div>
            </Link>
          </Button>

          {user ? (
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform" asChild>
              <Link href="/dashboard">
                <User className="h-5 w-5" />
              </Link>
            </Button>
          ) : (
            <Button className="hover:scale-105 transition-transform" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
