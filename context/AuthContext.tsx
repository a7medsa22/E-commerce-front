"use client"

import type React from "react"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { AuthUser } from "@/lib/auth"
import { clearStoredUser, clearTokens, getStoredUser, setStoredUser, setTokens } from "@/lib/auth"
import { authService } from "@/services/auth.service"

type AuthContextValue = {
  user: AuthUser | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, firstName?: string, lastName?: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const u = getStoredUser()
    if (u) setUser(u)
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const { access, refresh, user } = await authService.login({ email, password })
      setTokens(access, refresh)
      setStoredUser(user)
      setUser(user)
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (email: string, password: string, firstName?: string, lastName?: string) => {
    setIsLoading(true)
    try {
      const { access, refresh, user } = await authService.signup({ email, password, firstName, lastName })
      setTokens(access, refresh)
      setStoredUser(user)
      setUser(user)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    await authService.logout()
    clearTokens()
    clearStoredUser()
    setUser(null)
  }

  const value = useMemo<AuthContextValue>(() => ({ user, isLoading, login, signup, logout }), [user, isLoading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuthContext must be used within AuthProvider")
  return ctx
}
