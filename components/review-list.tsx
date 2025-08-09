"use client"

import { StarRating } from "./star-rating"

type Review = {
  id: string
  author: string
  rating: number
  title: string
  body: string
  date: string
}

export default function ReviewList({
  reviews = [
    {
      id: "1",
      author: "Alex J.",
      rating: 5,
      title: "Great quality for the price",
      body: "Very impressed with the build and sound. Battery life meets expectations.",
      date: "2025-07-02",
    },
    {
      id: "2",
      author: "Taylor R.",
      rating: 4,
      title: "Solid but could improve",
      body: "Comfortable, decent noise isolation. Wish the app had more EQ options.",
      date: "2025-06-18",
    },
  ],
}: {
  reviews?: Review[]
}) {
  const avg =
    reviews.length > 0 ? Math.round((reviews.reduce((a, r) => a + r.rating, 0) / reviews.length) * 10) / 10 : 0

  return (
    <section aria-labelledby="customer-reviews">
      <h3 id="customer-reviews" className="text-lg font-semibold mb-3">
        Customer reviews
      </h3>
      <div className="flex items-center gap-2 mb-4">
        <StarRating value={avg} />
        <span className="text-sm text-muted-foreground">{avg} out of 5</span>
        <span className="text-sm text-muted-foreground">• {reviews.length} ratings</span>
      </div>
      <div className="space-y-4">
        {reviews.map((r) => (
          <article key={r.id} className="border rounded p-3 bg-white">
            <header className="flex items-center justify-between mb-1">
              <div className="font-medium">{r.author}</div>
              <StarRating value={r.rating} />
            </header>
            <div className="text-sm font-medium">{r.title}</div>
            <p className="text-sm text-muted-foreground">{r.body}</p>
            <div className="text-xs text-muted-foreground mt-1">Reviewed on {new Date(r.date).toDateString()}</div>
          </article>
        ))}
      </div>
    </section>
  )
}
