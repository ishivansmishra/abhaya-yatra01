import { LoginForm } from "@/components/auth/login-form"
import { Shield, BadgeCheck } from "lucide-react"
import Link from "next/link"

export default function AuthorityLoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Header */}
        <div className="text-center space-y-4">
          <Link href="/" className="flex items-center justify-center space-x-2">
            <Shield className="h-10 w-10 text-primary" />
            <span className="text-2xl font-bold">AbhayaYatra</span>
          </Link>
          <div className="space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <BadgeCheck className="h-5 w-5 text-primary" />
              <h1 className="text-2xl font-bold">Authority Login</h1>
            </div>
            <p className="text-muted-foreground">Access your authority dashboard and monitoring tools</p>
          </div>
        </div>

        <LoginForm userType="authority" />

        {/* Footer */}
        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/auth/authority/register" className="text-primary hover:underline">
              Register as Authority
            </Link>
          </p>
          <p className="text-sm text-muted-foreground">
            Are you a tourist?{" "}
            <Link href="/auth/tourist/login" className="text-primary hover:underline">
              Tourist Login
            </Link>
          </p>
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
