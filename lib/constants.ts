export const BASE_API =
  typeof window !== "undefined"
    ? (process.env.NEXT_PUBLIC_BASE_API_URL as string) || "https://api.example.com"
    : (process.env.NEXT_PUBLIC_BASE_API_URL as string) || "https://api.example.com"

// Demo mode returns mocked responses without hitting a backend.
// Set NEXT_PUBLIC_DEMO_MODE="false" to use real API endpoints.
export const DEMO_MODE = (process.env.NEXT_PUBLIC_DEMO_MODE ?? "true") !== "false"

export const STORAGE_KEYS = {
  access: "access_token",
  refresh: "refresh_token",
  user: "user",
}
