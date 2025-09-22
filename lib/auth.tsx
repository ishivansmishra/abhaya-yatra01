"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  userType: "tourist" | "authority"
  organization?: string
  department?: string
  region?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, userType: "tourist" | "authority") => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      // Simulate checking authentication status
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("auth-token="))
        ?.split("=")[1]

      if (token) {
        // Simulate fetching user data
        const userData = localStorage.getItem("user-data")
        if (userData) {
          setUser(JSON.parse(userData))
        }
      }
    } catch (error) {
      console.error("Auth check failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string, userType: "tourist" | "authority"): Promise<boolean> => {
    try {
      setIsLoading(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simulate successful login
      const mockUser: User = {
        id: "1",
        email,
        firstName: "John",
        lastName: "Doe",
        userType,
        ...(userType === "authority" && {
          organization: "Tourism Department",
          department: "Safety Division",
          region: "Assam",
        }),
      }

      // Set cookies (simulated)
      document.cookie = `auth-token=mock-jwt-token; path=/; max-age=86400`
      document.cookie = `user-type=${userType}; path=/; max-age=86400`

      // Store user data
      localStorage.setItem("user-data", JSON.stringify(mockUser))

      setUser(mockUser)
      return true
    } catch (error) {
      console.error("Login failed:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    // Clear cookies
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"
    document.cookie = "user-type=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"

    // Clear local storage
    localStorage.removeItem("user-data")

    setUser(null)

    // Consumers should handle navigation after logout (so it's testable and controllable)
    return true
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
