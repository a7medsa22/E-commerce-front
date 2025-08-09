"use client"

import { Star } from "lucide-react"

export function StarRating({ value = 0, outOf = 5, size = 16 }: { value?: number; outOf?: number; size?: number }) {
  const full = Math.floor(value)
  return (
    <div className="flex items-center" aria-label={`Rating ${value} out of ${outOf}`}>
      {Array.from({ length: outOf }).map((_, i) => (
        <Star
          key={i}
          className={`mr-0.5 ${i < full ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  )
}
