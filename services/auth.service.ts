import { api } from "@/lib/axios"
import { DEMO_MODE } from "@/lib/constants"
import type { AuthUser } from "@/lib/auth"

type LoginPayload = { email: string; password: string }
type SignupPayload = { email: string; password: string; firstName?: string; lastName?: string }

export type AuthResponse = {
  access: string
  refresh?: string
  user: AuthUser
}

function normalizeAuthResponse(raw: any): AuthResponse {
  const src = raw?.data ?? raw
  // Common token shapes
  const access =
    src?.access ||
    src?.accessToken ||
    src?.token ||
    src?.jwt ||
    (typeof src?.tokens === "object" ? src.tokens.access : undefined)
  const refresh =
    src?.refresh || src?.refreshToken || (typeof src?.tokens === "object" ? src.tokens.refresh : undefined)
  const user = src?.user ??
    src?.data?.user ?? {
      id: src?.userId ?? src?._id ?? "",
      email: src?.email ?? "",
      firstName: src?.firstName ?? src?.name?.split?.(" ")?.[0],
      lastName: src?.lastName ?? src?.name?.split?.(" ")?.slice(1)?.join(" "),
      isAdmin: Boolean(src?.role && String(src.role).toLowerCase().includes("admin")),
    }
  if (!access) throw new Error("Missing access token in auth response")
  return { access, refresh, user }
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return {
        access: "demo-access",
        refresh: "demo-refresh",
        user: {
          id: "u_demo",
          email: payload.email,
          firstName: "Demo",
          lastName: "User",
          isAdmin: payload.email.includes("+admin"),
        },
      }
    }
    const { data } = await api.post("/auth/login", payload)
    return normalizeAuthResponse(data)
  },

  async signup(payload: SignupPayload): Promise<AuthResponse> {
    if (DEMO_MODE) {
      await new Promise((r) => setTimeout(r, 300))
      return {
        access: "demo-access",
        refresh: "demo-refresh",
        user: {
          id: "u_demo_2",
          email: payload.email,
          firstName: payload.firstName ?? "New",
          lastName: payload.lastName ?? "User",
          isAdmin: false,
        },
      }
    }
    const { data } = await api.post("/auth/signup", payload)
    return normalizeAuthResponse(data)
  },

  async logout(): Promise<void> {
    // No explicit logout endpoint listed; clear tokens client-side.
    return
  },
}
