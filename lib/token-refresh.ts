import { getRefreshToken } from "./auth"

// Placeholder: your backend doesn't list a refresh endpoint yet.
// When you add one (e.g. POST /auth/refresh), implement the flow here.
export async function refreshAccessToken(): Promise<string | null> {
  const refresh = getRefreshToken()
  if (!refresh) return null

  // Example (uncomment and adapt when you have a refresh route):
  // try {
  //   const { data } = await api.post<{ access: string; refresh?: string }>("/auth/refresh", { refresh })
  //   if (data?.access) {
  //     setTokens(data.access, data.refresh)
  //     return `Bearer ${data.access}`
  //   }
  // } catch {
  //   // fall through to logout handling upstream
  // }
  return null
}
