"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, AlertTriangle, Shield, Hospital, Phone, Users, Navigation } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SafetyIncident {
  id: string
  type: "emergency" | "warning" | "info"
  title: string
  description: string
  location: { lat: number; lng: number; name: string }
  timestamp: string
  severity: "low" | "medium" | "high"
  reportedBy: string
}

interface SafetyZone {
  id: string
  name: string
  type: "safe" | "caution" | "danger"
  coordinates: { lat: number; lng: number }[]
  description: string
}

interface EmergencyService {
  id: string
  type: "hospital" | "police" | "fire"
  name: string
  location: { lat: number; lng: number }
  contact: string
  distance: string
}

export function InteractiveSafetyMap() {
  const { toast } = useToast()
  const [selectedIncident, setSelectedIncident] = useState<SafetyIncident | null>(null)
  const [mapView, setMapView] = useState<"incidents" | "zones" | "services">("incidents")
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  // Mock data - in real app, this would come from API
  const [incidents] = useState<SafetyIncident[]>([
    {
      id: "1",
      type: "emergency",
      title: "Road Accident",
      description: "Vehicle collision reported on NH-37",
      location: { lat: 26.1445, lng: 91.7362, name: "NH-37, Guwahati" },
      timestamp: "2024-01-15T10:30:00Z",
      severity: "high",
      reportedBy: "Tourist ID: T001",
    },
    {
      id: "2",
      type: "warning",
      title: "Heavy Rainfall",
      description: "Flooding risk in low-lying areas",
      location: { lat: 26.1158, lng: 91.7086, name: "Fancy Bazaar Area" },
      timestamp: "2024-01-15T09:15:00Z",
      severity: "medium",
      reportedBy: "Weather Service",
    },
    {
      id: "3",
      type: "info",
      title: "Tourist Assistance",
      description: "Help desk available for tourists",
      location: { lat: 26.1833, lng: 91.75, name: "Kamakhya Temple" },
      timestamp: "2024-01-15T08:00:00Z",
      severity: "low",
      reportedBy: "Tourism Board",
    },
  ])

  const [safetyZones] = useState<SafetyZone[]>([
    {
      id: "1",
      name: "Tourist Safe Zone",
      type: "safe",
      coordinates: [
        { lat: 26.1445, lng: 91.7362 },
        { lat: 26.15, lng: 91.74 },
        { lat: 26.14, lng: 91.745 },
      ],
      description: "Well-patrolled area with tourist facilities",
    },
    {
      id: "2",
      name: "Flood Risk Area",
      type: "danger",
      coordinates: [
        { lat: 26.11, lng: 91.7 },
        { lat: 26.12, lng: 91.71 },
        { lat: 26.115, lng: 91.72 },
      ],
      description: "Prone to flooding during monsoon",
    },
  ])

  const [emergencyServices] = useState<EmergencyService[]>([
    {
      id: "1",
      type: "hospital",
      name: "Guwahati Medical College",
      location: { lat: 26.1445, lng: 91.7362 },
      contact: "+91-361-2528008",
      distance: "2.3 km",
    },
    {
      id: "2",
      type: "police",
      name: "Fancy Bazaar Police Station",
      location: { lat: 26.1158, lng: 91.7086 },
      contact: "100",
      distance: "1.8 km",
    },
  ])

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Location access denied:", error)
        },
      )
    }
  }, [])

  const handleIncidentClick = (incident: SafetyIncident) => {
    setSelectedIncident(incident)
    toast({
      title: "Incident Details",
      description: `${incident.title} - ${incident.location.name}`,
    })
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getZoneColor = (type: string) => {
    switch (type) {
      case "safe":
        return "bg-green-100 border-green-500"
      case "caution":
        return "bg-yellow-100 border-yellow-500"
      case "danger":
        return "bg-red-100 border-red-500"
      default:
        return "bg-gray-100 border-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Interactive Safety Map
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant={mapView === "incidents" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("incidents")}
            >
              <AlertTriangle className="h-4 w-4 mr-1" />
              Incidents
            </Button>
            <Button variant={mapView === "zones" ? "default" : "outline"} size="sm" onClick={() => setMapView("zones")}>
              <Shield className="h-4 w-4 mr-1" />
              Safety Zones
            </Button>
            <Button
              variant={mapView === "services" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("services")}
            >
              <Hospital className="h-4 w-4 mr-1" />
              Emergency Services
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Map Container */}
          <div className="relative h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border-2 border-dashed border-gray-300 overflow-hidden">
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-100 to-yellow-100 opacity-50" />

            {/* User Location */}
            {userLocation && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse" />
                  <div className="absolute -top-1 -left-1 w-6 h-6 bg-blue-600 rounded-full opacity-30 animate-ping" />
                </div>
                <Badge className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-blue-600">
                  You are here
                </Badge>
              </div>
            )}

            {/* Incidents View */}
            {mapView === "incidents" &&
              incidents.map((incident, index) => (
                <div
                  key={incident.id}
                  className={`absolute cursor-pointer transform transition-all duration-300 hover:scale-110`}
                  style={{
                    top: `${20 + index * 25}%`,
                    left: `${30 + index * 20}%`,
                  }}
                  onClick={() => handleIncidentClick(incident)}
                >
                  <div
                    className={`w-3 h-3 rounded-full ${getSeverityColor(incident.severity)} border-2 border-white shadow-lg animate-pulse`}
                  />
                  <Badge className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs whitespace-nowrap">
                    {incident.title}
                  </Badge>
                </div>
              ))}

            {/* Safety Zones View */}
            {mapView === "zones" &&
              safetyZones.map((zone, index) => (
                <div
                  key={zone.id}
                  className={`absolute rounded-lg border-2 ${getZoneColor(zone.type)} opacity-70 transition-all duration-300 hover:opacity-90`}
                  style={{
                    top: `${15 + index * 30}%`,
                    left: `${20 + index * 25}%`,
                    width: "120px",
                    height: "80px",
                  }}
                >
                  <div className="p-2">
                    <Badge variant="outline" className="text-xs">
                      {zone.name}
                    </Badge>
                  </div>
                </div>
              ))}

            {/* Emergency Services View */}
            {mapView === "services" &&
              emergencyServices.map((service, index) => (
                <div
                  key={service.id}
                  className="absolute cursor-pointer transform transition-all duration-300 hover:scale-110"
                  style={{
                    top: `${25 + index * 35}%`,
                    left: `${40 + index * 15}%`,
                  }}
                >
                  <div className="w-6 h-6 bg-red-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                    {service.type === "hospital" && <Hospital className="h-3 w-3 text-white" />}
                    {service.type === "police" && <Shield className="h-3 w-3 text-white" />}
                    {service.type === "fire" && <Phone className="h-3 w-3 text-white" />}
                  </div>
                  <Badge className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs whitespace-nowrap">
                    {service.name}
                  </Badge>
                </div>
              ))}

            {/* Map Legend */}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <div className="text-xs font-semibold mb-2">Legend</div>
              {mapView === "incidents" && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-xs">High Risk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    <span className="text-xs">Medium Risk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-xs">Low Risk</span>
                  </div>
                </div>
              )}
              {mapView === "zones" && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-xs">Safe Zone</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    <span className="text-xs">Caution Zone</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-xs">Danger Zone</span>
                  </div>
                </div>
              )}
              {mapView === "services" && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Hospital className="h-3 w-3 text-red-600" />
                    <span className="text-xs">Hospital</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-3 w-3 text-red-600" />
                    <span className="text-xs">Police</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Incident Details Panel */}
      {selectedIncident && (
        <Card className="border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Incident Details
              </span>
              <Badge variant={selectedIncident.severity === "high" ? "destructive" : "secondary"}>
                {selectedIncident.severity.toUpperCase()}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{selectedIncident.title}</h3>
              <p className="text-muted-foreground">{selectedIncident.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium">Location</div>
                <div className="text-sm text-muted-foreground">{selectedIncident.location.name}</div>
              </div>
              <div>
                <div className="text-sm font-medium">Reported By</div>
                <div className="text-sm text-muted-foreground">{selectedIncident.reportedBy}</div>
              </div>
              <div>
                <div className="text-sm font-medium">Time</div>
                <div className="text-sm text-muted-foreground">
                  {new Date(selectedIncident.timestamp).toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium">Type</div>
                <div className="text-sm text-muted-foreground capitalize">{selectedIncident.type}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="flex items-center gap-1">
                <Navigation className="h-4 w-4" />
                Get Directions
              </Button>
              <Button size="sm" variant="outline" className="flex items-center gap-1 bg-transparent">
                <Users className="h-4 w-4" />
                Report Similar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">Safe</div>
                <div className="text-sm text-muted-foreground">Current Status</div>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{incidents.length}</div>
                <div className="text-sm text-muted-foreground">Active Incidents</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{emergencyServices.length}</div>
                <div className="text-sm text-muted-foreground">Nearby Services</div>
              </div>
              <Hospital className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
