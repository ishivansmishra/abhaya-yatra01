"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Camera,
  Video,
  Mic,
  MicOff,
  MapPin,
  Upload,
  X,
  Send,
  Clock,
  User,
  Phone,
  FileText,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface MediaFile {
  id: string
  type: "image" | "video" | "audio"
  file: File
  preview: string
  duration?: number
}

interface IncidentReport {
  id: string
  type: string
  severity: "low" | "medium" | "high" | "critical"
  title: string
  description: string
  location: {
    lat: number
    lng: number
    address: string
  }
  media: MediaFile[]
  voiceNote?: string
  reporterInfo: {
    name: string
    phone: string
    touristId: string
  }
  timestamp: string
  status: "draft" | "submitted" | "under_review" | "resolved"
}

export function IncidentReportingSystem() {
  const { toast } = useToast()
  const [isRecording, setIsRecording] = useState(false)
  const [recordingDuration, setRecordingDuration] = useState(0)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const recordingRef = useRef<MediaRecorder | null>(null)
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const [report, setReport] = useState<Partial<IncidentReport>>({
    type: "",
    severity: "medium",
    title: "",
    description: "",
    location: {
      lat: 26.1445,
      lng: 91.7362,
      address: "Fancy Bazaar, Guwahati, Assam 781001",
    },
    media: [],
    reporterInfo: {
      name: "Rajesh Kumar",
      phone: "+91-9876543210",
      touristId: "AY-2024-001234",
    },
    status: "draft",
  })

  const incidentTypes = [
    { value: "accident", label: "Traffic Accident", icon: "🚗" },
    { value: "theft", label: "Theft/Robbery", icon: "🔒" },
    { value: "harassment", label: "Harassment", icon: "⚠️" },
    { value: "medical", label: "Medical Emergency", icon: "🏥" },
    { value: "natural", label: "Natural Disaster", icon: "🌪️" },
    { value: "fraud", label: "Tourist Fraud", icon: "💰" },
    { value: "infrastructure", label: "Infrastructure Issue", icon: "🏗️" },
    { value: "other", label: "Other", icon: "📝" },
  ]

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: "image" | "video") => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const mediaFile: MediaFile = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        type,
        file,
        preview: URL.createObjectURL(file),
      }

      if (type === "video") {
        const video = document.createElement("video")
        video.src = mediaFile.preview
        video.onloadedmetadata = () => {
          mediaFile.duration = video.duration
        }
      }

      setReport((prev) => ({
        ...prev,
        media: [...(prev.media || []), mediaFile],
      }))
    })

    toast({
      title: "Media Added",
      description: `${type === "image" ? "Photo" : "Video"} added to incident report`,
    })
  }

  const removeMedia = (mediaId: string) => {
    setReport((prev) => ({
      ...prev,
      media: prev.media?.filter((m) => m.id !== mediaId) || [],
    }))
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      recordingRef.current = mediaRecorder

      const chunks: BlobPart[] = []
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data)
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/wav" })
        const audioFile: MediaFile = {
          id: Date.now().toString(),
          type: "audio",
          file: new File([blob], "voice-note.wav", { type: "audio/wav" }),
          preview: URL.createObjectURL(blob),
          duration: recordingDuration,
        }

        setReport((prev) => ({
          ...prev,
          media: [...(prev.media || []), audioFile],
        }))

        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingDuration(0)

      recordingIntervalRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1)
      }, 1000)

      toast({
        title: "Recording Started",
        description: "Voice note recording in progress",
      })
    } catch (error) {
      toast({
        title: "Recording Failed",
        description: "Could not access microphone",
        variant: "destructive",
      })
    }
  }

  const stopRecording = () => {
    if (recordingRef.current && isRecording) {
      recordingRef.current.stop()
      setIsRecording(false)

      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current)
      }

      toast({
        title: "Recording Stopped",
        description: "Voice note saved to incident report",
      })
    }
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setReport((prev) => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              address: "Current Location (GPS)",
            },
          }))

          toast({
            title: "Location Updated",
            description: "Current GPS location added to report",
          })
        },
        (error) => {
          toast({
            title: "Location Error",
            description: "Could not get current location",
            variant: "destructive",
          })
        },
      )
    }
  }

  const submitReport = async () => {
    if (!report.type || !report.title || !report.description) {
      toast({
        title: "Incomplete Report",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)
    setUploadProgress(0)

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setUploadProgress(0)

      toast({
        title: "Report Submitted",
        description: "Your incident report has been submitted successfully",
      })

      // Reset form
      setReport({
        type: "",
        severity: "medium",
        title: "",
        description: "",
        location: report.location,
        media: [],
        reporterInfo: report.reporterInfo,
        status: "draft",
      })
    }, 2000)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="space-y-6">
      {/* Report Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Report an Incident
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Incident Type */}
          <div className="space-y-2">
            <Label htmlFor="incident-type">Incident Type *</Label>
            <Select value={report.type} onValueChange={(value) => setReport((prev) => ({ ...prev, type: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select incident type" />
              </SelectTrigger>
              <SelectContent>
                {incidentTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <span className="flex items-center gap-2">
                      <span>{type.icon}</span>
                      {type.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Severity */}
          <div className="space-y-2">
            <Label htmlFor="severity">Severity Level</Label>
            <Select
              value={report.severity}
              onValueChange={(value: any) => setReport((prev) => ({ ...prev, severity: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    Low - Minor issue
                  </span>
                </SelectItem>
                <SelectItem value="medium">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    Medium - Moderate concern
                  </span>
                </SelectItem>
                <SelectItem value="high">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    High - Serious issue
                  </span>
                </SelectItem>
                <SelectItem value="critical">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    Critical - Emergency
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Incident Title *</Label>
            <Input
              id="title"
              placeholder="Brief description of the incident"
              value={report.title}
              onChange={(e) => setReport((prev) => ({ ...prev, title: e.target.value }))}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Detailed Description *</Label>
            <Textarea
              id="description"
              placeholder="Provide detailed information about what happened, when, and any other relevant details..."
              rows={4}
              value={report.description}
              onChange={(e) => setReport((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <Separator />

          {/* Location */}
          <div className="space-y-2">
            <Label>Location Information</Label>
            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <div>
                    <div className="font-medium">Current Location</div>
                    <div className="text-sm text-muted-foreground">{report.location?.address}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={getCurrentLocation}>
                  Update Location
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* Media Upload */}
          <div className="space-y-4">
            <Label>Add Evidence (Photos, Videos, Voice Notes)</Label>

            {/* Upload Buttons */}
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2"
              >
                <Camera className="h-4 w-4" />
                Add Photos
              </Button>
              <Button
                variant="outline"
                onClick={() => videoInputRef.current?.click()}
                className="flex items-center gap-2"
              >
                <Video className="h-4 w-4" />
                Add Video
              </Button>
              <Button
                variant="outline"
                onClick={isRecording ? stopRecording : startRecording}
                className={`flex items-center gap-2 ${isRecording ? "bg-red-50 border-red-500 text-red-600" : ""}`}
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {isRecording ? `Recording ${formatDuration(recordingDuration)}` : "Voice Note"}
              </Button>
            </div>

            {/* Hidden File Inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleFileUpload(e, "image")}
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              multiple
              className="hidden"
              onChange={(e) => handleFileUpload(e, "video")}
            />

            {/* Media Preview */}
            {report.media && report.media.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {report.media.map((media) => (
                  <div key={media.id} className="relative group">
                    <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      {media.type === "image" && (
                        <img
                          src={media.preview || "/placeholder.svg"}
                          alt="Evidence"
                          className="w-full h-full object-cover"
                        />
                      )}
                      {media.type === "video" && (
                        <div className="w-full h-full flex items-center justify-center">
                          <Video className="h-8 w-8 text-gray-500" />
                        </div>
                      )}
                      {media.type === "audio" && (
                        <div className="w-full h-full flex items-center justify-center flex-col gap-2">
                          <Mic className="h-8 w-8 text-gray-500" />
                          <div className="text-xs text-center">
                            {media.duration && formatDuration(Math.floor(media.duration))}
                          </div>
                        </div>
                      )}
                    </div>
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeMedia(media.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                    <Badge className="absolute bottom-2 left-2 text-xs">{media.type.toUpperCase()}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* Reporter Information */}
          <div className="space-y-2">
            <Label>Reporter Information</Label>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="font-medium">{report.reporterInfo?.name}</span>
                <Badge variant="outline">{report.reporterInfo?.touristId}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm text-muted-foreground">{report.reporterInfo?.phone}</span>
              </div>
            </div>
          </div>

          {/* Submit Progress */}
          {isSubmitting && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Uploading report...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} />
            </div>
          )}

          {/* Submit Button */}
          <Button onClick={submitReport} disabled={isSubmitting} className="w-full" size="lg">
            {isSubmitting ? (
              <>
                <Upload className="h-4 w-4 mr-2 animate-spin" />
                Submitting Report...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit Incident Report
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Quick Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Quick Report Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { type: "accident", title: "Traffic Accident", desc: "Vehicle collision or road incident" },
              { type: "theft", title: "Theft/Robbery", desc: "Personal belongings stolen" },
              { type: "harassment", title: "Tourist Harassment", desc: "Unwanted attention or behavior" },
              { type: "fraud", title: "Tourist Fraud", desc: "Overcharging or scam attempt" },
            ].map((template) => (
              <Button
                key={template.type}
                variant="outline"
                className="h-auto p-4 text-left justify-start bg-transparent"
                onClick={() =>
                  setReport((prev) => ({
                    ...prev,
                    type: template.type,
                    title: template.title,
                  }))
                }
              >
                <div>
                  <div className="font-medium">{template.title}</div>
                  <div className="text-sm text-muted-foreground">{template.desc}</div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Safety Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Reporting Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <div className="font-medium">Report Immediately</div>
                <div className="text-muted-foreground">
                  For emergencies, call emergency services first, then file a report
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <div className="font-medium">Provide Details</div>
                <div className="text-muted-foreground">
                  Include as much information as possible - time, location, people involved
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <div className="font-medium">Add Evidence</div>
                <div className="text-muted-foreground">
                  Photos, videos, and voice notes help authorities understand the situation
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
