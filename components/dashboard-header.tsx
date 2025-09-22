import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Search, User, Shield, Menu } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AbhayaYatra</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
              <Link href="/chat">
                <Button variant="ghost" size="sm">
                  AI Assistant
                </Button>
              </Link>
              <Link href="/location">
                <Button variant="ghost" size="sm">
                  Location
                </Button>
              </Link>
              <Link href="/emergency">
                <Button variant="ghost" size="sm">
                  Emergency
                </Button>
              </Link>
              <Link href="/wallet">
                <Button variant="ghost" size="sm">
                  Wallet
                </Button>
              </Link>
              <Link href="/analytics">
                <Button variant="ghost" size="sm">
                  Analytics
                </Button>
              </Link>
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-4 w-4" />
            </Button>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-destructive">3</Badge>
            </Button>

            <ThemeToggle />

            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>

            <Link href="/auth/login">
              <Button className="hidden md:flex">Log in</Button>
            </Link>

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
