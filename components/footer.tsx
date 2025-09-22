import Link from "next/link"
import { Shield, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AbhayaYatra</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI-powered tourist safety platform ensuring secure and memorable journeys across India.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/emergency" className="text-muted-foreground hover:text-foreground">
                  Emergency SOS
                </Link>
              </li>
              <li>
                <Link href="/location" className="text-muted-foreground hover:text-foreground">
                  Location Tracking
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-muted-foreground hover:text-foreground">
                  AI Assistant
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="text-muted-foreground hover:text-foreground">
                  Safety Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-foreground">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency Contacts */}
          <div className="space-y-4">
            <h3 className="font-semibold">Emergency</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">
                Police: <span className="text-foreground font-medium">100</span>
              </li>
              <li className="text-muted-foreground">
                Fire: <span className="text-foreground font-medium">101</span>
              </li>
              <li className="text-muted-foreground">
                Ambulance: <span className="text-foreground font-medium">108</span>
              </li>
              <li className="text-muted-foreground">
                Tourist Helpline: <span className="text-foreground font-medium">1363</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <span>Design and Developed by</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span className="font-semibold text-foreground">Sudarshan System</span>
            </div>
            <div className="text-sm text-muted-foreground">© 2024 AbhayaYatra. All rights reserved.</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
