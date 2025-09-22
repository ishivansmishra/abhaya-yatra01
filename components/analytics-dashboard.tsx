"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  MapPin,
  Shield,
  AlertTriangle,
  Activity,
  Clock,
  BarChart3,
  Download,
  Filter,
  CheckCircle,
} from "lucide-react"
import { useState } from "react"

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("7d")

  // Sample data for charts
  const safetyTrendData = [
    { date: "Jan 1", score: 88, incidents: 12, users: 1200 },
    { date: "Jan 2", score: 92, incidents: 8, users: 1350 },
    { date: "Jan 3", score: 89, incidents: 15, users: 1180 },
    { date: "Jan 4", score: 94, incidents: 6, users: 1420 },
    { date: "Jan 5", score: 91, incidents: 9, users: 1380 },
    { date: "Jan 6", score: 96, incidents: 4, users: 1500 },
    { date: "Jan 7", score: 93, incidents: 7, users: 1450 },
  ]

  const locationData = [
    { location: "Mumbai", users: 2847, safetyScore: 94, incidents: 23 },
    { location: "Delhi", users: 2156, safetyScore: 89, incidents: 34 },
    { location: "Bangalore", users: 1923, safetyScore: 96, incidents: 12 },
    { location: "Chennai", users: 1654, safetyScore: 91, incidents: 18 },
    { location: "Kolkata", users: 1432, safetyScore: 87, incidents: 28 },
  ]

  const incidentTypeData = [
    { name: "Medical", value: 35, color: "#ef4444" },
    { name: "Security", value: 28, color: "#f97316" },
    { name: "Transport", value: 22, color: "#eab308" },
    { name: "Weather", value: 15, color: "#22c55e" },
  ]

  const userEngagementData = [
    { hour: "00", active: 120, sos: 2, chat: 45 },
    { hour: "04", active: 80, sos: 1, chat: 20 },
    { hour: "08", active: 450, sos: 5, chat: 180 },
    { hour: "12", active: 680, sos: 8, chat: 320 },
    { hour: "16", active: 520, sos: 6, chat: 240 },
    { hour: "20", active: 380, sos: 4, chat: 160 },
  ]

  const kpiData = [
    {
      title: "Active Users",
      value: "12,847",
      change: "+12.5%",
      trend: "up",
      icon: Users,
      description: "Currently monitored travelers",
    },
    {
      title: "Safety Score",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      icon: Shield,
      description: "Average platform safety score",
    },
    {
      title: "Response Time",
      value: "2.3 min",
      change: "-15%",
      trend: "up",
      icon: Clock,
      description: "Average emergency response time",
    },
    {
      title: "Incidents Resolved",
      value: "98.7%",
      change: "+1.2%",
      trend: "up",
      icon: CheckCircle,
      description: "Successfully resolved incidents",
    },
  ]

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? TrendingUp : TrendingDown
  }

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-primary" : "text-destructive"
  }

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button variant={timeRange === "24h" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("24h")}>
            24h
          </Button>
          <Button variant={timeRange === "7d" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("7d")}>
            7d
          </Button>
          <Button variant={timeRange === "30d" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("30d")}>
            30d
          </Button>
          <Button variant={timeRange === "90d" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("90d")}>
            90d
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon
          const TrendIcon = getTrendIcon(kpi.trend)
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold">{kpi.value}</span>
                      <div className={`flex items-center space-x-1 ${getTrendColor(kpi.trend)}`}>
                        <TrendIcon className="h-4 w-4" />
                        <span className="text-sm font-medium">{kpi.change}</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{kpi.description}</p>
                  </div>
                  <Icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="safety">Safety Trends</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
          <TabsTrigger value="users">User Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Safety Score Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Safety Score Trend</span>
                </CardTitle>
                <CardDescription>Platform safety score over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={safetyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="date" className="text-muted-foreground" />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Active Users */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Active Users</span>
                </CardTitle>
                <CardDescription>Daily active user count</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={safetyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="date" className="text-muted-foreground" />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area type="monotone" dataKey="users" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="safety" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Safety Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Safety Metrics</span>
                </CardTitle>
                <CardDescription>Comprehensive safety analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={safetyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="date" className="text-muted-foreground" />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      name="Safety Score"
                    />
                    <Line
                      type="monotone"
                      dataKey="incidents"
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      name="Incidents"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Incident Types */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Incident Distribution</span>
                </CardTitle>
                <CardDescription>Types of incidents reported</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={incidentTypeData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {incidentTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="locations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Location Analytics</span>
              </CardTitle>
              <CardDescription>Safety metrics by location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationData.map((location, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-background rounded-full">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{location.location}</p>
                        <p className="text-sm text-muted-foreground">{location.users.toLocaleString()} active users</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{location.safetyScore}%</p>
                        <p className="text-xs text-muted-foreground">Safety Score</p>
                      </div>
                      <Progress value={location.safetyScore} className="w-20 h-2" />
                      <Badge variant="outline" className="text-xs">
                        {location.incidents} incidents
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Incident Analysis</span>
              </CardTitle>
              <CardDescription>Detailed incident tracking and resolution</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={safetyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="incidents" fill="hsl(var(--destructive))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>User Activity Patterns</span>
              </CardTitle>
              <CardDescription>Hourly user engagement and platform usage</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={userEngagementData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="hour" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="active" fill="hsl(var(--primary))" name="Active Users" />
                  <Bar dataKey="chat" fill="hsl(var(--chart-2))" name="AI Chat Usage" />
                  <Bar dataKey="sos" fill="hsl(var(--destructive))" name="SOS Activations" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
