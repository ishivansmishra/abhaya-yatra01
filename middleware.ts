import { NextResponse } from "next/server"


// Define protected routes that require authentication
const protectedRoutes = [
  "/dashboard",
  "/chat",
  "/location",
  "/emergency",
  "/wallet",
  "/analytics",
  "/profile",
  "/settings",
]

// Define public routes that don't require authentication
const publicRoutes = [
  "/",
  "/auth/login",
  "/auth/register",
  "/auth/tourist/login",
  "/auth/tourist/register",
  "/auth/authority/login",
  "/auth/authority/register",
  "/auth/forgot-password",
  "/auth/verify-email",
  "/privacy",
  "/terms",
  "/help",
  "/contact",
]

export function middleware(request: any) {
  const { pathname } = request.nextUrl

  // Allow opt-in enforcement of authentication via env var.
  // When REQUIRE_AUTH is not set to 'true' the middleware will not redirect.
  const requireAuth = process.env.REQUIRE_AUTH === "true"

  if (!requireAuth) {
    return NextResponse.next()
  }

  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))

  // Check if the current path is public
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route))

  // Get authentication token from cookies (simulated for now)
  const token = request.cookies.get("auth-token")?.value
  const userType = request.cookies.get("user-type")?.value // 'tourist' or 'authority'

  // If accessing a protected route without authentication
  if (isProtectedRoute && !token) {
    // Redirect to appropriate login page based on route or default to tourist login
    const loginUrl = new URL("/auth/tourist/login", request.url)
    loginUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // If authenticated user tries to access auth pages, redirect to dashboard
  if (token && pathname.startsWith("/auth/")) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  // Authority-specific route protection (future implementation)
  if (pathname.startsWith("/authority/") && userType !== "authority") {
    return NextResponse.redirect(new URL("/auth/authority/login", request.url))
  }

  // Tourist-specific route protection (future implementation)
  if (pathname.startsWith("/tourist/") && userType !== "tourist") {
    return NextResponse.redirect(new URL("/auth/tourist/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
