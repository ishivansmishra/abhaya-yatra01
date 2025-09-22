import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Activity, Shield, MapPin, AlertTriangle, CheckCircle, Clock, MoreHorizontal } from "lucide-react"

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: "safety_check",
      title: "Safety check completed",
      description: "All systems operational in your area",
      timestamp: "2 minutes ago",
      status: "success",
      icon: CheckCircle,
    },
    {
      id: 2,
      type: "location_update",
      title: "Location updated",
      description: "Moved to Marine Drive area",
      timestamp: "5 minutes ago",
      status: "info",
      icon: MapPin,
    },
    {
      id: 3,
      type: "alert",
      title: "Weather alert",
      description: "Heavy rain expected in 2 hours",
      timestamp: "15 minutes ago",
      status: "warning",
      icon: AlertTriangle,
    },
    {
      id: 4,
      type: "security",
      title: "Identity verified",
      description: "Blockchain verification successful",
      timestamp: "1 hour ago",
      status: "success",
      icon: Shield,
    },
    {
      id: 5,
      type: "activity",
      title: "AI assistant used",
      description: "Asked about nearby restaurants",
      timestamp: "2 hours ago",
      status: "info",
      icon: Activity,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-primary"
      case "warning":
        return "text-chart-4"
      case "info":
        return "text-chart-2"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return "bg-primary/10 text-primary border-primary/20"
      case "warning":
        return "bg-chart-4/10 text-chart-4 border-chart-4/20"
      case "info":
        return "bg-chart-2/10 text-chart-2 border-chart-2/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>Your safety and travel activity timeline</CardDescription>
          </div>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <div key={activity.id} className="flex items-start space-x-3 group">
                <div className={`p-2 rounded-full ${getStatusColor(activity.status)} bg-card border`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className={`text-xs ${getStatusBadge(activity.status)}`}>
                        {activity.status}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.timestamp}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="pt-4 border-t border-border mt-4">
          <Button variant="ghost" className="w-full text-sm">
            View all activity
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
