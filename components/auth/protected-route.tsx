"use client"

import React, { useEffect } from "react"

import { useAuth } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredUserType?: "tourist" | "authority"
  fallbackUrl?: string
}

export function ProtectedRoute({
  children,
  requiredUserType,
  fallbackUrl = "/auth/tourist/login",
}: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  const requireAuth = typeof process !== 'undefined' && process.env.NEXT_PUBLIC_REQUIRE_AUTH === "true"

  useEffect(() => {
    if (!isLoading && requireAuth) {
      if (!user) {
        // No user, redirect to login
        router.push(fallbackUrl)
        return
      }

      if (requiredUserType && user.userType !== requiredUserType) {
        // Wrong user type, redirect to appropriate login
        const redirectUrl = requiredUserType === "authority" ? "/auth/authority/login" : "/auth/tourist/login"
        router.push(redirectUrl)
        return
      }
    }
  }, [user, isLoading, requiredUserType, fallbackUrl, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading...</span>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect via useEffect
  }

  if (requiredUserType && user.userType !== requiredUserType) {
    return null // Will redirect via useEffect
  }

  return <>{children}</>
}
