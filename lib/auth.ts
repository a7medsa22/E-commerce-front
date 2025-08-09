export type AuthUser = {
  id: string
  email: string
  firstName?: string
  lastName?: string
  isAdmin?: boolean
}

import { STORAGE_KEYS } from "./constants"

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(STORAGE_KEYS.access)
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(STORAGE_KEYS.refresh)
}

export function setTokens(access: string, refresh?: string) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.access, access)
  if (refresh) localStorage.setItem(STORAGE_KEYS.refresh, refresh)
}

export function clearTokens() {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEYS.access)
  localStorage.removeItem(STORAGE_KEYS.refresh)
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(STORAGE_KEYS.user)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function setStoredUser(user: AuthUser) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
}

export function clearStoredUser() {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEYS.user)
}
