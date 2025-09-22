"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Phone,
  MapPin,
  Clock,
  Users,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Shield,
  Heart,
  Zap,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface EmergencyContact {
  id: string
  name: string
  phone: string
  relationship: string
  priority: number
  status: "calling" | "connected" | "failed" | "pending"
}

interface EmergencyService {
  id: string
  name: string
  phone: string
  type: "police" | "medical" | "fire" | "tourist"
  estimatedArrival: string
  status: "notified" | "dispatched" | "arrived"
}

export function AdvancedSOSSystem() {
  const { toast } = useToast()
  const [isEmergencyActive, setIsEmergencyActive] = useState(false)
  const [countdown, setCountdown] = useState(10)
  const [emergencyType, setEmergencyType] = useState<"medical" | "security" | "accident" | "natural" | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null)
  const countdownRef = useRef<NodeJS.Timeout | null>(null)

  const [emergencyContacts] = useState<EmergencyContact[]>([
    { id: "1", name: "Priya Kumar", phone: "+91-9876543211", relationship: "Spouse", priority: 1, status: "pending" },
    {
      id: "2",
      name: "Dr. Amit Sharma",
      phone: "+91-9876543212",
      relationship: "Family Doctor",
      priority: 2,
      status: "pending",
    },
    { id: "3", name: "Ravi Kumar", phone: "+91-9876543213", relationship: "Brother", priority: 3, status: "pending" },
  ])

  const [emergencyServices] = useState<EmergencyService[]>([
    {
      id: "1",
      name: "Assam Police Emergency",
      phone: "100",
      type: "police",
      estimatedArrival: "8-12 min",
      status: "notified",
    },
    {
      id: "2",
      name: "Medical Emergency",
      phone: "108",
      type: "medical",
      estimatedArrival: "10-15 min",
      status: "notified",
    },
    {
      id: "3",
      name: "Tourist Helpline",
      phone: "1363",
      type: "tourist",
      estimatedArrival: "5-10 min",
      status: "dispatched",
    },
  ])

  useEffect(() => {
    if (isEmergencyActive && countdown > 0) {
      countdownRef.current = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
    } else if (isEmergencyActive && countdown === 0) {
      // Emergency activated - start calling contacts
      initiateEmergencyProtocol()
    }

    return () => {
      if (countdownRef.current) {
        clearTimeout(countdownRef.current)
      }
    }
  }, [isEmergencyActive, countdown])

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: "Fancy Bazaar, Guwahati, Assam 781001", // Mock address
          })
        },
        (error) => {
          console.log("Location access denied:", error)
        },
      )
    }
  }, [])

  const startEmergency = (type: "medical" | "security" | "accident" | "natural") => {
    setEmergencyType(type)
    setIsEmergencyActive(true)
    setCountdown(10)

    toast({
      title: "Emergency Alert Initiated",
      description: `${type.toUpperCase()} emergency - 10 seconds to cancel`,
      variant: "destructive",
    })

    // Start voice announcement
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(
        `Emergency alert activated. ${type} emergency detected. Contacting emergency services in 10 seconds. Press cancel to stop.`,
      )
      utterance.rate = 1.2
      utterance.volume = 1
      speechSynthesis.speak(utterance)
      setIsSpeaking(true)
    }
  }

  const cancelEmergency = () => {
    setIsEmergencyActive(false)
    setCountdown(10)
    setEmergencyType(null)
    setIsSpeaking(false)

    if (countdownRef.current) {
      clearTimeout(countdownRef.current)
    }

    // Stop speech
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel()
    }

    toast({
      title: "Emergency Cancelled",
      description: "Emergency alert has been cancelled successfully",
    })
  }

  const initiateEmergencyProtocol = () => {
    toast({
      title: "Emergency Protocol Activated",
      description: "Contacting emergency services and personal contacts",
      variant: "destructive",
    })

    // Simulate calling emergency contacts
    emergencyContacts.forEach((contact, index) => {
      setTimeout(() => {
        contact.status = "calling"
        toast({
          title: `Calling ${contact.name}`,
          description: `Attempting to reach emergency contact`,
        })

        // Simulate call completion
        setTimeout(() => {
          contact.status = Math.random() > 0.3 ? "connected" : "failed"
        }, 3000)
      }, index * 2000)
    })
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    toast({
      title: isRecording ? "Recording Stopped" : "Recording Started",
      description: isRecording ? "Voice message saved" : "Recording emergency voice message",
    })
  }

  const getEmergencyIcon = (type: string) => {
    switch (type) {
      case "medical":
        return <Heart className="h-6 w-6" />
      case "security":
        return <Shield className="h-6 w-6" />
      case "accident":
        return <AlertTriangle className="h-6 w-6" />
      case "natural":
        return <Zap className="h-6 w-6" />
      default:
        return <AlertTriangle className="h-6 w-6" />
    }
  }

  const getServiceIcon = (type: string) => {
    switch (type) {
      case "police":
        return <Shield className="h-5 w-5" />
      case "medical":
        return <Heart className="h-5 w-5" />
      case "fire":
        return <Zap className="h-5 w-5" />
      case "tourist":
        return <Users className="h-5 w-5" />
      default:
        return <Phone className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
      case "arrived":
        return "bg-green-500"
      case "calling":
      case "dispatched":
        return "bg-yellow-500"
      case "failed":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  if (isEmergencyActive) {
    return (
      <div className="fixed inset-0 bg-red-600/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-red-500 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4 animate-pulse">
              {getEmergencyIcon(emergencyType || "medical")}
            </div>
            <CardTitle className="text-2xl text-red-600">{emergencyType?.toUpperCase()} EMERGENCY</CardTitle>
            <div className="text-4xl font-bold text-red-600 animate-pulse">{countdown}</div>
            <div className="text-sm text-muted-foreground">Seconds to cancel</div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={(10 - countdown) * 10} className="h-3" />

            {location && (
              <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-red-600" />
                  <span className="font-medium">Current Location:</span>
                </div>
                <div className="text-sm text-muted-foreground mt-1">{location.address}</div>
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={toggleRecording} variant={isRecording ? "destructive" : "outline"} className="flex-1">
                {isRecording ? <MicOff className="h-4 w-4 mr-2" /> : <Mic className="h-4 w-4 mr-2" />}
                {isRecording ? "Stop Recording" : "Record Message"}
              </Button>
              <Button onClick={() => setIsSpeaking(!isSpeaking)} variant="outline" size="icon">
                {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            </div>

            <Button
              onClick={cancelEmergency}
              variant="outline"
              className="w-full border-red-500 text-red-600 hover:bg-red-50 bg-transparent"
              size="lg"
            >
              CANCEL EMERGENCY
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Emergency Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Emergency SOS System
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={() => startEmergency("medical")}
              variant="destructive"
              size="lg"
              className="h-20 flex-col gap-2"
            >
              <Heart className="h-8 w-8" />
              Medical Emergency
            </Button>
            <Button
              onClick={() => startEmergency("security")}
              variant="destructive"
              size="lg"
              className="h-20 flex-col gap-2"
            >
              <Shield className="h-8 w-8" />
              Security Threat
            </Button>
            <Button
              onClick={() => startEmergency("accident")}
              variant="destructive"
              size="lg"
              className="h-20 flex-col gap-2"
            >
              <AlertTriangle className="h-8 w-8" />
              Accident
            </Button>
            <Button
              onClick={() => startEmergency("natural")}
              variant="destructive"
              size="lg"
              className="h-20 flex-col gap-2"
            >
              <Zap className="h-8 w-8" />
              Natural Disaster
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Location */}
      {location && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Current Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Location Tracked</div>
                  <div className="text-sm text-muted-foreground">{location.address}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                  </div>
                </div>
                <Badge className="bg-green-500 text-white">GPS Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {emergencyContacts.map((contact) => (
              <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(contact.status)}`} />
                  <div>
                    <div className="font-medium">{contact.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {contact.relationship} • {contact.phone}
                    </div>
                  </div>
                </div>
                <Badge variant="outline">Priority {contact.priority}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Services */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Emergency Services
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {emergencyServices.map((service) => (
              <div key={service.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getServiceIcon(service.type)}
                  <div>
                    <div className="font-medium">{service.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {service.phone} • ETA: {service.estimatedArrival}
                    </div>
                  </div>
                </div>
                <Badge className={`${getStatusColor(service.status)} text-white`}>{service.status.toUpperCase()}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Safety Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Emergency Preparedness
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <div className="font-medium">Stay Calm</div>
                <div className="text-muted-foreground">
                  Take deep breaths and assess the situation before activating SOS
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <div className="font-medium">Provide Clear Information</div>
                <div className="text-muted-foreground">
                  When help arrives, clearly explain the emergency and your needs
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <div className="font-medium">Follow Instructions</div>
                <div className="text-muted-foreground">
                  Listen carefully to emergency responders and follow their guidance
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
