import { RegisterForm } from "@/components/auth/register-form"
import { Shield, MapPin } from "lucide-react"
import Link from "next/link"

export default function TouristRegisterPage() {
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
              <MapPin className="h-5 w-5 text-primary" />
              <h1 className="text-2xl font-bold">Tourist Registration</h1>
            </div>
            <p className="text-muted-foreground">Join thousands of travelers staying safe with AI-powered protection</p>
          </div>
        </div>

        <RegisterForm userType="tourist" />

        {/* Footer */}
        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/tourist/login" className="text-primary hover:underline">
              Sign in as Tourist
            </Link>
          </p>
          <p className="text-sm text-muted-foreground">
            Are you an authority?{" "}
            <Link href="/auth/authority/register" className="text-primary hover:underline">
              Authority Registration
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
