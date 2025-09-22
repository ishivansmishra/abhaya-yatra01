import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, MapPin, Users, AlertTriangle, TrendingUp, Activity } from "lucide-react"

export function SafetyMetrics() {
  const metrics = [
    {
      title: "Overall Safety Score",
      value: "94%",
      description: "Based on current location and conditions",
      icon: Shield,
      progress: 94,
      status: "excellent",
      trend: "+2%",
    },
    {
      title: "Active Travelers",
      value: "2,847",
      description: "Currently monitored in your region",
      icon: Users,
      progress: 78,
      status: "good",
      trend: "+12%",
    },
    {
      title: "Emergency Response",
      value: "< 3 min",
      description: "Average response time",
      icon: Activity,
      progress: 92,
      status: "excellent",
      trend: "-15s",
    },
    {
      title: "Risk Alerts",
      value: "2",
      description: "Active alerts in your area",
      icon: AlertTriangle,
      progress: 25,
      status: "warning",
      trend: "-1",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-primary text-primary-foreground"
      case "good":
        return "bg-chart-2 text-white"
      case "warning":
        return "bg-chart-4 text-black"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Safety Overview</h2>
        <Badge variant="outline" className="text-primary border-primary">
          <MapPin className="h-3 w-3 mr-1" />
          Mumbai, India
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(metric.status)} variant="secondary">
                      {metric.status}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {metric.trend}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <CardDescription>{metric.description}</CardDescription>
                  <Progress value={metric.progress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
