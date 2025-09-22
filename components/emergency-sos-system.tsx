"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Phone,
  MapPin,
  Shield,
  Users,
  AlertTriangle,
  CheckCircle,
  X,
  Volume2,
  Camera,
  Mic,
  Share,
  Heart,
  Zap,
} from "lucide-react"
import { useState, useEffect } from "react"

export function EmergencySOSSystem() {
  const [sosActive, setSosActive] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [emergencyType, setEmergencyType] = useState("")
  const [location, setLocation] = useState("Marine Drive, Mumbai")
  const [contacts, setContacts] = useState([
    { name: "Emergency Services", number: "112", type: "official" },
    { name: "Tourist Helpline", number: "1363", type: "official" },
    { name: "John Doe", number: "+91 98765 43210", type: "personal" },
    { name: "Jane Smith", number: "+91 87654 32109", type: "personal" },
  ])

  const emergencyTypes = [
    { id: "medical", label: "Medical Emergency", icon: Heart, color: "text-red-500" },
    { id: "security", label: "Security Threat", icon: Shield, color: "text-orange-500" },
    { id: "accident", label: "Accident", icon: AlertTriangle, color: "text-yellow-500" },
    { id: "lost", label: "Lost/Stranded", icon: MapPin, color: "text-blue-500" },
    { id: "other", label: "Other Emergency", icon: Zap, color: "text-purple-500" },
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (sosActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [sosActive, countdown])

  const handleSOSActivation = () => {
    setSosActive(true)
    setCountdown(10) // 10 second countdown before auto-activation
  }

  const handleSOSCancel = () => {
    setSosActive(false)
    setCountdown(0)
    setEmergencyType("")
  }

  const handleEmergencyConfirm = () => {
    setCountdown(0)
    // Simulate emergency response activation
    console.log("Emergency activated:", { type: emergencyType, location })
  }

  return (
    <div className="space-y-6">
      {/* SOS Activation Status */}
      {sosActive && (
        <Alert className="border-destructive bg-destructive/10">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>
              {countdown > 0
                ? `Emergency will be activated in ${countdown} seconds`
                : "Emergency response has been activated"}
            </span>
            {countdown > 0 && (
              <Button variant="outline" size="sm" onClick={handleSOSCancel}>
                <X className="h-4 w-4 mr-1" />
                Cancel
              </Button>
            )}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emergency SOS Button */}
        <Card className="lg:col-span-2">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-destructive">Emergency SOS</CardTitle>
            <CardDescription>Press and hold for 3 seconds to activate emergency response</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="relative">
              <Button
                size="lg"
                variant="destructive"
                className={`h-32 w-32 rounded-full text-xl font-bold ${
                  sosActive ? "animate-pulse" : ""
                } transition-all duration-300 hover:scale-105`}
                onMouseDown={() => {
                  if (!sosActive) {
                    setTimeout(() => handleSOSActivation(), 3000)
                  }
                }}
                disabled={sosActive && countdown === 0}
              >
                {sosActive ? (
                  countdown > 0 ? (
                    <div className="flex flex-col items-center">
                      <AlertTriangle className="h-8 w-8 mb-2" />
                      <span>{countdown}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <CheckCircle className="h-8 w-8 mb-2" />
                      <span className="text-sm">ACTIVE</span>
                    </div>
                  )
                ) : (
                  <div className="flex flex-col items-center">
                    <Phone className="h-8 w-8 mb-2" />
                    <span>SOS</span>
                  </div>
                )}
              </Button>
              {sosActive && countdown > 0 && <Progress value={((10 - countdown) / 10) * 100} className="mt-4 h-2" />}
            </div>

            {!sosActive && (
              <p className="text-sm text-muted-foreground">
                Hold the SOS button for 3 seconds to activate emergency response
              </p>
            )}
          </CardContent>
        </Card>

        {/* Emergency Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Emergency Type</span>
            </CardTitle>
            <CardDescription>Select the type of emergency you're experiencing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              {emergencyTypes.map((type) => {
                const Icon = type.icon
                return (
                  <Button
                    key={type.id}
                    variant={emergencyType === type.id ? "default" : "outline"}
                    className="h-auto p-4 justify-start"
                    onClick={() => setEmergencyType(type.id)}
                  >
                    <Icon className={`h-5 w-5 mr-3 ${type.color}`} />
                    <span>{type.label}</span>
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Current Location */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Current Location</span>
            </CardTitle>
            <CardDescription>Your location will be shared with emergency responders</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-medium">Live Location</span>
                <Badge variant="outline" className="text-xs">
                  GPS Active
                </Badge>
              </div>
              <p className="text-sm">{location}</p>
              <p className="text-xs text-muted-foreground">Accuracy: ±5 meters</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share Location
              </Button>
              <Button variant="outline" size="sm">
                <Camera className="h-4 w-4 mr-2" />
                Send Photo
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Emergency Contacts</span>
            </CardTitle>
            <CardDescription>Contacts that will be notified automatically</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {contacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium text-sm">{contact.name}</p>
                    <p className="text-xs text-muted-foreground">{contact.number}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={contact.type === "official" ? "default" : "secondary"} className="text-xs">
                      {contact.type}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>Additional emergency assistance options</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto p-3 flex flex-col items-center space-y-2 bg-transparent">
                <Volume2 className="h-5 w-5" />
                <span className="text-xs">Sound Alarm</span>
              </Button>
              <Button variant="outline" className="h-auto p-3 flex flex-col items-center space-y-2 bg-transparent">
                <Mic className="h-5 w-5" />
                <span className="text-xs">Voice Message</span>
              </Button>
              <Button variant="outline" className="h-auto p-3 flex flex-col items-center space-y-2 bg-transparent">
                <Camera className="h-5 w-5" />
                <span className="text-xs">Take Photo</span>
              </Button>
              <Button variant="outline" className="h-auto p-3 flex flex-col items-center space-y-2 bg-transparent">
                <Shield className="h-5 w-5" />
                <span className="text-xs">Safe Mode</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Message */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
            <CardDescription>Provide any additional details about your emergency (optional)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Describe your situation, injuries, or any other relevant information..."
              className="min-h-[100px]"
            />
            <div className="flex justify-between items-center">
              <p className="text-xs text-muted-foreground">This information will be shared with emergency responders</p>
              {sosActive && countdown === 0 && (
                <Button onClick={handleEmergencyConfirm} className="bg-destructive hover:bg-destructive/90">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Confirm Emergency
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
