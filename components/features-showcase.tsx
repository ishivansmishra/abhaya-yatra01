import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Smartphone,
  MapPin,
  MessageSquare,
  Wallet,
  BarChart3,
  Shield,
  Zap,
  Users,
  Camera,
  Globe,
  Clock,
  Award,
} from "lucide-react"
import Link from "next/link"

export function FeaturesShowcase() {
  const features = [
    {
      icon: Smartphone,
      title: "Emergency SOS",
      description: "One-tap emergency alert system with GPS location sharing to authorities and emergency contacts.",
      category: "Safety",
      color: "bg-red-500/10 text-red-600 dark:text-red-400",
    },
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description: "Live location monitoring with geofencing alerts and safe zone notifications for peace of mind.",
      category: "Location",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      icon: MessageSquare,
      title: "AI Travel Assistant",
      description: "24/7 AI-powered chatbot providing local insights, safety tips, and instant travel assistance.",
      category: "AI",
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      icon: Wallet,
      title: "Secure Digital Wallet",
      description: "Blockchain-secured digital wallet for safe transactions and identity verification.",
      category: "Finance",
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      icon: BarChart3,
      title: "Safety Analytics",
      description: "Comprehensive safety reports and risk analysis for informed travel decisions.",
      category: "Analytics",
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
    {
      icon: Shield,
      title: "Identity Protection",
      description: "Advanced encryption and blockchain technology to protect your personal information.",
      category: "Security",
      color: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    },
    {
      icon: Camera,
      title: "Incident Reporting",
      description: "Quick photo and video reporting system for safety incidents with automatic location tagging.",
      category: "Reporting",
      color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with verified local guides, fellow travelers, and safety volunteers in your area.",
      category: "Community",
      color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Available in 8+ regional languages including Hindi, English, Assamese, Bengali, and more.",
      category: "Accessibility",
      color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    },
    {
      icon: Zap,
      title: "Offline Mode",
      description: "Essential safety features work even without internet connection for remote area travel.",
      category: "Reliability",
      color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
    },
    {
      icon: Clock,
      title: "Travel Timeline",
      description: "Automatic journey tracking with timestamps and location history for safety records.",
      category: "Tracking",
      color: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    },
    {
      icon: Award,
      title: "Safety Certification",
      description: "Earn safety badges and certifications for responsible travel practices.",
      category: "Gamification",
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
  ]

  const categories = [...new Set(features.map((f) => f.category))]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="secondary" className="mb-4">
            Complete Feature Set
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Everything You Need for Safe Travel</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Discover our comprehensive suite of AI-powered safety features designed specifically for travelers exploring
            the beautiful Northeast India region.
          </p>
        </div>

        {/* Feature Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Badge key={category} variant="outline" className="px-3 py-1">
              {category}
            </Badge>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-primary"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg ${feature.color} mb-3`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.category}
                  </Badge>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Ready to Travel Safely?</h3>
            <p className="text-muted-foreground">
              Join thousands of travelers who trust AbhayaYatra for their safety needs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/tourist/register">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started as Tourist
              </Button>
            </Link>
            <Link href="/auth/authority/register">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                Register as Authority
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
