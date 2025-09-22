"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Navigation,
  Shield,
  Clock,
  Users,
  CheckCircle,
  Settings,
  EyeOff,
  Battery,
  Signal,
  Route,
  Building,
} from "lucide-react"
import { useState, useEffect } from "react"

export function LocationTrackingSystem() {
  const [isTracking, setIsTracking] = useState(true)
  const [currentLocation, setCurrentLocation] = useState({
    address: "Marine Drive, Mumbai, Maharashtra",
    coordinates: { lat: 18.9434, lng: 72.8234 },
    accuracy: 5,
    timestamp: new Date(),
  })

  const [safeZones] = useState([
    {
      id: 1,
      name: "Hotel Taj Mahal Palace",
      type: "accommodation",
      distance: 0.2,
      status: "safe",
      icon: Building,
    },
    {
      id: 2,
      name: "Gateway of India",
      type: "tourist_spot",
      distance: 0.3,
      status: "safe",
      icon: MapPin,
    },
    {
      id: 3,
      name: "Colaba Causeway",
      type: "shopping",
      distance: 0.5,
      status: "moderate",
      icon: Building,
    },
    {
      id: 4,
      name: "Chhatrapati Shivaji Terminus",
      type: "transport",
      distance: 2.1,
      status: "caution",
      icon: Route,
    },
  ])

  const [locationHistory] = useState([
    {
      id: 1,
      address: "Marine Drive, Mumbai",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      duration: "5 min",
      safetyScore: 95,
    },
    {
      id: 2,
      address: "Gateway of India, Mumbai",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      duration: "25 min",
      safetyScore: 92,
    },
    {
      id: 3,
      address: "Colaba Market, Mumbai",
      timestamp: new Date(Date.now() - 90 * 60 * 1000),
      duration: "1 hour",
      safetyScore: 88,
    },
  ])

  const [deviceStatus] = useState({
    gps: { status: "active", accuracy: 95 },
    network: { status: "4G LTE", strength: 85 },
    battery: { level: 67, status: "normal" },
  })

  useEffect(() => {
    // Simulate location updates
    const interval = setInterval(() => {
      if (isTracking) {
        setCurrentLocation((prev) => ({
          ...prev,
          timestamp: new Date(),
        }))
      }
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [isTracking])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "text-primary"
      case "moderate":
        return "text-chart-4"
      case "caution":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-primary/10 text-primary border-primary/20"
      case "moderate":
        return "bg-chart-4/10 text-chart-4 border-chart-4/20"
      case "caution":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Location Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Tracking Status</p>
                <div className="flex items-center space-x-2">
                  {isTracking ? (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  ) : (
                    <EyeOff className="h-5 w-5 text-muted-foreground" />
                  )}
                  <span className="text-2xl font-bold">{isTracking ? "Active" : "Paused"}</span>
                </div>
              </div>
              <Switch checked={isTracking} onCheckedChange={setIsTracking} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Current Safety Score</p>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">94%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Last Update</p>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="text-2xl font-bold">2 min</span>
              </div>
              <p className="text-xs text-muted-foreground">ago</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="current">Current Location</TabsTrigger>
          <TabsTrigger value="zones">Safe Zones</TabsTrigger>
          <TabsTrigger value="history">Location History</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Location Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Current Location</span>
                </CardTitle>
                <CardDescription>Real-time location information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{currentLocation.address}</p>
                      <p className="text-sm text-muted-foreground">
                        {currentLocation.coordinates.lat.toFixed(6)}, {currentLocation.coordinates.lng.toFixed(6)}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Live
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Accuracy: ±{currentLocation.accuracy}m</span>
                    <span className="text-muted-foreground">{currentLocation.timestamp.toLocaleTimeString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-3 flex flex-col items-center space-y-2 bg-transparent">
                    <Navigation className="h-5 w-5" />
                    <span className="text-xs">Get Directions</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-3 flex flex-col items-center space-y-2 bg-transparent">
                    <Users className="h-5 w-5" />
                    <span className="text-xs">Share Location</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Device Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Device Status</span>
                </CardTitle>
                <CardDescription>Location tracking device information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm">GPS Signal</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={deviceStatus.gps.accuracy} className="w-16 h-2" />
                      <span className="text-xs text-muted-foreground">{deviceStatus.gps.accuracy}%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Signal className="h-4 w-4 text-chart-2" />
                      <span className="text-sm">Network</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={deviceStatus.network.strength} className="w-16 h-2" />
                      <Badge variant="outline" className="text-xs">
                        {deviceStatus.network.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Battery className="h-4 w-4 text-chart-4" />
                      <span className="text-sm">Battery</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={deviceStatus.battery.level} className="w-16 h-2" />
                      <span className="text-xs text-muted-foreground">{deviceStatus.battery.level}%</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Location Services</span>
                    <Badge variant="outline" className="text-xs bg-primary/10 text-primary">
                      Enabled
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="zones" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Nearby Safe Zones</span>
              </CardTitle>
              <CardDescription>Safe areas and points of interest around your location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {safeZones.map((zone) => {
                  const Icon = zone.icon
                  return (
                    <div key={zone.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-5 w-5 ${getStatusColor(zone.status)}`} />
                        <div>
                          <p className="font-medium">{zone.name}</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {zone.type.replace("_", " ")} • {zone.distance} km away
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className={`text-xs ${getStatusBadge(zone.status)}`}>
                          {zone.status}
                        </Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Navigation className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Location History</span>
              </CardTitle>
              <CardDescription>Your recent location timeline and safety scores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationHistory.map((location) => (
                  <div key={location.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-background rounded-full">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{location.address}</p>
                        <p className="text-sm text-muted-foreground">
                          {location.timestamp.toLocaleString()} • {location.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <p className="text-sm font-medium">{location.safetyScore}%</p>
                        <p className="text-xs text-muted-foreground">Safety Score</p>
                      </div>
                      <Progress value={location.safetyScore} className="w-16 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tracking Preferences</CardTitle>
                <CardDescription>Configure how your location is tracked and shared</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Real-time Tracking</p>
                    <p className="text-sm text-muted-foreground">Continuous location monitoring</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Share with Emergency Contacts</p>
                    <p className="text-sm text-muted-foreground">Auto-share location during emergencies</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Location History</p>
                    <p className="text-sm text-muted-foreground">Save location history for analysis</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Control who can see your location information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Anonymous Mode</p>
                    <p className="text-sm text-muted-foreground">Hide personal details from location data</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Data Encryption</p>
                    <p className="text-sm text-muted-foreground">Encrypt location data transmission</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-delete History</p>
                    <p className="text-sm text-muted-foreground">Delete location history after 30 days</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
