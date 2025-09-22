import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Phone, MessageCircle, MapPin, Shield, Wallet, Bot, Plus, Zap } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Emergency SOS",
      description: "Instant emergency alert",
      icon: Phone,
      variant: "destructive" as const,
      urgent: true,
    },
    {
      title: "AI Assistant",
      description: "Get travel guidance",
      icon: Bot,
      variant: "default" as const,
      badge: "AI",
    },
    {
      title: "Share Location",
      description: "Share with contacts",
      icon: MapPin,
      variant: "secondary" as const,
    },
    {
      title: "Safety Check",
      description: "Quick safety assessment",
      icon: Shield,
      variant: "outline" as const,
    },
    {
      title: "Token Wallet",
      description: "Manage AYT tokens",
      icon: Wallet,
      variant: "outline" as const,
      badge: "Blockchain",
    },
    {
      title: "Report Issue",
      description: "Report safety concern",
      icon: MessageCircle,
      variant: "outline" as const,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>Essential safety tools at your fingertips</CardDescription>
          </div>
          <Button variant="ghost" size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant={action.variant}
                className={`h-auto p-4 flex flex-col items-center space-y-2 relative ${
                  action.urgent ? "animate-pulse" : ""
                }`}
              >
                {action.badge && <Badge className="absolute -top-1 -right-1 text-xs px-1 py-0">{action.badge}</Badge>}
                <Icon className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium text-xs">{action.title}</div>
                  <div className="text-xs opacity-70">{action.description}</div>
                </div>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
