"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Search, ShoppingCart, Menu, Globe, ChevronDown, BadgeDollarSign, Gift, RefreshCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import LanguageSwitcher from "./LanguageSwitcher"

const categoryOptions = ["All", "Electronics", "Computers", "Home", "Beauty", "Fashion", "Sports", "Books"]

export function AmazonHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const initialQuery = params.get("search") ?? ""
  const initialCategory = params.get("category") ?? "All"

  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState(initialCategory)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  const onSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    const searchParams = new URLSearchParams()
    if (query) searchParams.set("search", query)
    if (category && category !== "All") searchParams.set("category", category)
    router.push(`/products${searchParams.toString() ? `?${searchParams.toString()}` : ""}`)
  }

  const secondaryItems = useMemo(
    () => [
      { label: "All", href: "/products", icon: Menu },
      { label: "Today's Deals", href: "/products?deal=true", icon: BadgeDollarSign },
      { label: "Customer Service", href: "/profile", icon: RefreshCcw },
      { label: "Registry", href: "/wishlist", icon: Gift },
    ],
    [],
  )

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="w-full bg-[#131921] text-white">
        <div className="container mx-auto px-3">
          <div className="flex items-center gap-3 py-2">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 px-2 py-1 hover:outline hover:outline-1 hover:outline-white/30 rounded"
            >
              <span className="font-bold text-lg">
                Shop<span className="text-amber-400">Ease</span>
              </span>
            </Link>

            {/* Deliver to */}
            <Link
              href="/profile"
              className="hidden md:flex items-center gap-2 px-2 py-1 hover:outline hover:outline-1 hover:outline-white/30 rounded"
            >
              <MapPin className="h-5 w-5 text-white" />
              <div className="leading-tight">
                <div className="text-xs text-gray-300">Deliver to</div>
                <div className="text-sm font-semibold">Your Location</div>
              </div>
            </Link>

            {/* Desktop search */}
            <form
              onSubmit={onSubmit}
              className={cn(
                "flex-1 hidden lg:flex items-stretch rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amber-400",
                "bg-white",
              )}
            >
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger
                  aria-label="Search in"
                  className="rounded-none w-[140px] bg-gray-100 text-gray-700 border-0 border-r border-gray-200"
                >
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ShopEase"
                className="rounded-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-black"
              />
              <Button
                type="submit"
                className="rounded-none bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>
            </form>

            {/* Mobile search toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-white/10 ml-auto"
              onClick={() => setMobileSearchOpen((s) => !s)}
              aria-expanded={mobileSearchOpen}
              aria-controls="mobile-search"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Language */}
            <LanguageSwitcher />

            {/* Orders */}
            <Link
              href="/orders"
              className="hidden sm:flex flex-col px-2 py-1 hover:outline hover:outline-1 hover:outline-white/30 rounded"
            >
              <span className="text-xs text-gray-300">Returns</span>
              <span className="text-sm font-semibold">& Orders</span>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1 px-2 py-1 hover:outline hover:outline-1 hover:outline-white/30 rounded"
            >
              <div className="relative">
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute -top-2 -right-2 bg-amber-400 text-black text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full">
                  3
                </span>
              </div>
              <span className="hidden md:block font-semibold">Cart</span>
            </Link>
          </div>

          {/* Mobile search bar */}
          {mobileSearchOpen && (
            <form
              id="mobile-search"
              onSubmit={onSubmit}
              className="lg:hidden mb-2 flex items-stretch rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amber-400 bg-white"
            >
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger
                  aria-label="Search in"
                  className="rounded-none w-[140px] bg-gray-100 text-gray-700 border-0 border-r border-gray-200"
                >
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ShopEase"
                className="rounded-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-black"
              />
              <Button
                type="submit"
                className="rounded-none bg-amber-400 hover:bg-amber-500 text-black font-semibold px-4"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Secondary nav */}
      <div className="w-full bg-[#232f3e] text-white">
        <div className="container mx-auto px-3">
          <nav className="flex items-center gap-3 overflow-x-auto py-2 text-sm">
            {secondaryItems.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 whitespace-nowrap",
                    active && "bg-white/10",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default AmazonHeader
