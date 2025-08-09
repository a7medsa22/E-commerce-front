"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function ProductGallery({
  images = [
    "/main-product-display.png",
    "/side-angle-view.png",
    "/close-up-abstract.png",
    "/in-use-sign.png",
  ],
}: {
  images?: string[]
}) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex gap-3">
      <div className="flex flex-col gap-2">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            className={cn(
              "relative h-16 w-16 border rounded overflow-hidden bg-white",
              active === i && "ring-2 ring-primary",
            )}
            aria-label={`Show image ${i + 1}`}
          >
            <Image src={src || "/placeholder.svg"} alt={"Thumbnail " + (i + 1)} fill className="object-contain" />
          </button>
        ))}
      </div>
      <div className="relative flex-1 aspect-square border rounded bg-white">
        <Image
          src={images[active] || "/placeholder.svg"}
          alt={"Product image " + (active + 1)}
          fill
          className="object-contain"
        />
      </div>
    </div>
  )
}
