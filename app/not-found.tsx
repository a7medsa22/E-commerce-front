import Link from "next/link"

export default function NotFound() {
  return (
    <main className="container mx-auto px-4 py-24 text-center space-y-4">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      <p>
        <Link href="/" className="text-primary underline">
          Go back home
        </Link>
      </p>
    </main>
  )
}
