"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MapPin, Wifi, Battery, Signal, Clock, Settings, Eye, EyeOff } from "lucide-react"
import { useState } from "react"

export function LocationStatus() {
  const [isTracking, setIsTracking] = useState(true)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Location Status</span>
            </CardTitle>
            <CardDescription>Real-time monitoring and device status</CardDescription>
          </div>
          <Button variant="ghost" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Location Info */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Current Location</span>
            <Badge variant={isTracking ? "default" : "secondary"} className="text-xs">
              {isTracking ? "Active" : "Paused"}
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground">Marine Drive, Mumbai</div>
          <div className="text-xs text-muted-foreground">Last updated: 2 minutes ago</div>
        </div>

        {/* Device Status */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Signal className="h-4 w-4 text-primary" />
              <span className="text-sm">Signal</span>
            </div>
            <div className="flex items-center space-x-2">
              <Progress value={85} className="w-16 h-2" />
              <span className="text-xs text-muted-foreground">85%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Battery className="h-4 w-4 text-chart-4" />
              <span className="text-sm">Battery</span>
            </div>
            <div className="flex items-center space-x-2">
              <Progress value={67} className="w-16 h-2" />
              <span className="text-xs text-muted-foreground">67%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wifi className="h-4 w-4 text-chart-2" />
              <span className="text-sm">Connection</span>
            </div>
            <Badge variant="outline" className="text-xs">
              4G LTE
            </Badge>
          </div>
        </div>

        {/* Tracking Controls */}
        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Location Tracking</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsTracking(!isTracking)} className="h-8 px-2">
              {isTracking ? (
                <Eye className="h-4 w-4 text-primary" />
              ) : (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {isTracking ? "Your location is being monitored for safety" : "Location tracking is paused"}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
