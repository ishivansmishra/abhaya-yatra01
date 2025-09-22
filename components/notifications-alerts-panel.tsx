"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Bell,
  AlertTriangle,
  Shield,
  MapPin,
  Clock,
  Users,
  CheckCircle,
  X,
  Settings,
  Filter,
  Volume2,
  VolumeX,
  Smartphone,
  Mail,
  MessageSquare,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Notification {
  id: string
  type: "emergency" | "safety" | "weather" | "travel" | "system" | "recommendation"
  priority: "low" | "medium" | "high" | "critical"
  title: string
  message: string
  timestamp: string
  isRead: boolean
  actionRequired: boolean
  location?: string
  expiresAt?: string
  source: string
  category: string
}

interface NotificationSettings {
  emergencyAlerts: boolean
  safetyUpdates: boolean
  weatherWarnings: boolean
  travelRecommendations: boolean
  systemUpdates: boolean
  soundEnabled: boolean
  vibrationEnabled: boolean
  emailNotifications: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  quietHours: {
    enabled: boolean
    start: string
    end: string
  }
}

export function NotificationsAlertsPanel() {
  const { toast } = useToast()
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "emergency",
      priority: "critical",
      title: "Emergency Alert - Heavy Rainfall",
      message: "Severe weather warning issued for Guwahati region. Avoid low-lying areas and stay indoors if possible.",
      timestamp: "2024-01-15T14:30:00Z",
      isRead: false,
      actionRequired: true,
      location: "Guwahati, Assam",
      expiresAt: "2024-01-16T06:00:00Z",
      source: "Weather Department",
      category: "Weather Alert",
    },
    {
      id: "2",
      type: "safety",
      priority: "high",
      title: "Safety Update - Road Closure",
      message: "NH-37 partially blocked due to landslide. Alternative routes available via GS Road.",
      timestamp: "2024-01-15T12:15:00Z",
      isRead: false,
      actionRequired: false,
      location: "NH-37, Guwahati",
      source: "Traffic Police",
      category: "Traffic Update",
    },
    {
      id: "3",
      type: "travel",
      priority: "medium",
      title: "New Recommendation - Pobitora Wildlife Sanctuary",
      message: "Based on your interests, we recommend visiting Pobitora Wildlife Sanctuary. Best time: Early morning.",
      timestamp: "2024-01-15T10:00:00Z",
      isRead: true,
      actionRequired: false,
      source: "AI Recommendation Engine",
      category: "Travel Suggestion",
    },
    {
      id: "4",
      type: "system",
      priority: "low",
      title: "Digital ID Verified",
      message: "Your tourist digital ID has been successfully verified on blockchain. Trust score: 92%",
      timestamp: "2024-01-15T09:30:00Z",
      isRead: true,
      actionRequired: false,
      source: "AbhayaYatra System",
      category: "System Update",
    },
    {
      id: "5",
      type: "safety",
      priority: "medium",
      title: "Safety Tip - Festival Season",
      message: "Bihu festival approaching. Expect larger crowds at temples and cultural sites. Plan accordingly.",
      timestamp: "2024-01-15T08:00:00Z",
      isRead: false,
      actionRequired: false,
      location: "Assam Region",
      source: "Safety Advisory",
      category: "Festival Alert",
    },
  ])

  const [settings, setSettings] = useState<NotificationSettings>({
    emergencyAlerts: true,
    safetyUpdates: true,
    weatherWarnings: true,
    travelRecommendations: true,
    systemUpdates: false,
    soundEnabled: true,
    vibrationEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    quietHours: {
      enabled: true,
      start: "22:00",
      end: "07:00",
    },
  })

  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [showSettings, setShowSettings] = useState(false)

  const unreadCount = notifications.filter((n) => !n.isRead).length
  const criticalCount = notifications.filter((n) => n.priority === "critical" && !n.isRead).length

  useEffect(() => {
    // Simulate real-time notifications
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        // 5% chance every 5 seconds
        addNewNotification()
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const addNewNotification = () => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      type: "safety",
      priority: "medium",
      title: "Real-time Safety Update",
      message: "New safety information available for your current location.",
      timestamp: new Date().toISOString(),
      isRead: false,
      actionRequired: false,
      source: "Live Monitoring",
      category: "Safety Update",
    }

    setNotifications((prev) => [newNotification, ...prev])

    if (settings.soundEnabled) {
      // Play notification sound (simulated)
      toast({
        title: "New Safety Alert",
        description: newNotification.message,
      })
    }
  }

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    toast({
      title: "All Notifications Read",
      description: "Marked all notifications as read",
    })
  }

  const deleteNotification = (notificationId: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId))
    toast({
      title: "Notification Deleted",
      description: "Notification removed from your list",
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-500 text-white"
      case "high":
        return "bg-orange-500 text-white"
      case "medium":
        return "bg-yellow-500 text-white"
      case "low":
        return "bg-green-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "emergency":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "safety":
        return <Shield className="h-4 w-4 text-orange-600" />
      case "weather":
        return <Cloud className="h-4 w-4 text-blue-600" />
      case "travel":
        return <MapPin className="h-4 w-4 text-green-600" />
      case "system":
        return <Settings className="h-4 w-4 text-gray-600" />
      default:
        return <Bell className="h-4 w-4 text-blue-600" />
    }
  }

  const filteredNotifications = notifications.filter((notification) => {
    if (selectedFilter === "all") return true
    if (selectedFilter === "unread") return !notification.isRead
    if (selectedFilter === "critical") return notification.priority === "critical"
    return notification.type === selectedFilter
  })

  const updateSetting = (key: keyof NotificationSettings, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    toast({
      title: "Settings Updated",
      description: `${key} ${value ? "enabled" : "disabled"}`,
    })
  }

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications & Alerts
            </span>
            <div className="flex items-center gap-2">
              {criticalCount > 0 && (
                <Badge className="bg-red-500 text-white animate-pulse">{criticalCount} Critical</Badge>
              )}
              {unreadCount > 0 && <Badge variant="outline">{unreadCount} Unread</Badge>}
              <Button variant="outline" size="sm" onClick={() => setShowSettings(!showSettings)}>
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{criticalCount}</div>
              <div className="text-sm text-muted-foreground">Critical</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {notifications.filter((n) => n.priority === "high" && !n.isRead).length}
              </div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{unreadCount}</div>
              <div className="text-sm text-muted-foreground">Unread</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {notifications.filter((n) => n.actionRequired).length}
              </div>
              <div className="text-sm text-muted-foreground">Action Required</div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { key: "all", label: "All", icon: <Filter className="h-4 w-4" /> },
              { key: "unread", label: "Unread", icon: <Bell className="h-4 w-4" /> },
              { key: "critical", label: "Critical", icon: <AlertTriangle className="h-4 w-4" /> },
              { key: "emergency", label: "Emergency", icon: <AlertTriangle className="h-4 w-4" /> },
              { key: "safety", label: "Safety", icon: <Shield className="h-4 w-4" /> },
              { key: "travel", label: "Travel", icon: <MapPin className="h-4 w-4" /> },
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={selectedFilter === filter.key ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter.key)}
                className="flex items-center gap-1"
              >
                {filter.icon}
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              <CheckCircle className="h-4 w-4 mr-1" />
              Mark All Read
            </Button>
            <Button
              onClick={() => setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
              variant="outline"
              size="sm"
            >
              {settings.soundEnabled ? <Volume2 className="h-4 w-4 mr-1" /> : <VolumeX className="h-4 w-4 mr-1" />}
              {settings.soundEnabled ? "Mute" : "Unmute"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Settings Panel */}
      {showSettings && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Notification Types */}
            <div>
              <div className="text-sm font-medium mb-3">Notification Types</div>
              <div className="space-y-3">
                {[
                  {
                    key: "emergencyAlerts",
                    label: "Emergency Alerts",
                    desc: "Critical safety and emergency notifications",
                  },
                  { key: "safetyUpdates", label: "Safety Updates", desc: "General safety information and advisories" },
                  { key: "weatherWarnings", label: "Weather Warnings", desc: "Weather-related alerts and warnings" },
                  {
                    key: "travelRecommendations",
                    label: "Travel Recommendations",
                    desc: "Personalized travel suggestions",
                  },
                  { key: "systemUpdates", label: "System Updates", desc: "App updates and system notifications" },
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <div>
                      <Label htmlFor={setting.key} className="font-medium">
                        {setting.label}
                      </Label>
                      <div className="text-sm text-muted-foreground">{setting.desc}</div>
                    </div>
                    <Switch
                      id={setting.key}
                      checked={settings[setting.key as keyof NotificationSettings] as boolean}
                      onCheckedChange={(checked) => updateSetting(setting.key as keyof NotificationSettings, checked)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Delivery Methods */}
            <div>
              <div className="text-sm font-medium mb-3">Delivery Methods</div>
              <div className="space-y-3">
                {[
                  { key: "pushNotifications", label: "Push Notifications", icon: <Smartphone className="h-4 w-4" /> },
                  { key: "emailNotifications", label: "Email Notifications", icon: <Mail className="h-4 w-4" /> },
                  { key: "smsNotifications", label: "SMS Notifications", icon: <MessageSquare className="h-4 w-4" /> },
                ].map((method) => (
                  <div key={method.key} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {method.icon}
                      <Label htmlFor={method.key}>{method.label}</Label>
                    </div>
                    <Switch
                      id={method.key}
                      checked={settings[method.key as keyof NotificationSettings] as boolean}
                      onCheckedChange={(checked) => updateSetting(method.key as keyof NotificationSettings, checked)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Sound & Vibration */}
            <div>
              <div className="text-sm font-medium mb-3">Sound & Vibration</div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="soundEnabled">Sound Notifications</Label>
                  <Switch
                    id="soundEnabled"
                    checked={settings.soundEnabled}
                    onCheckedChange={(checked) => updateSetting("soundEnabled", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="vibrationEnabled">Vibration</Label>
                  <Switch
                    id="vibrationEnabled"
                    checked={settings.vibrationEnabled}
                    onCheckedChange={(checked) => updateSetting("vibrationEnabled", checked)}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Recent Notifications</span>
            <Badge variant="outline">{filteredNotifications.length} notifications</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[600px]">
            <div className="space-y-1">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors ${
                    !notification.isRead ? "bg-blue-50 dark:bg-blue-950/20 border-l-4 border-l-blue-500" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {getTypeIcon(notification.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                          <Badge className={`text-xs ${getPriorityColor(notification.priority)}`}>
                            {notification.priority.toUpperCase()}
                          </Badge>
                          {notification.actionRequired && (
                            <Badge variant="outline" className="text-xs text-red-600 border-red-600">
                              Action Required
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(notification.timestamp).toLocaleString()}
                          </div>
                          {notification.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {notification.location}
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {notification.source}
                          </div>
                        </div>
                        {notification.expiresAt && (
                          <div className="mt-2 text-xs text-yellow-600">
                            Expires: {new Date(notification.expiresAt).toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      {!notification.isRead && (
                        <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Emergency Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { service: "Police", number: "100", color: "text-blue-600" },
              { service: "Medical", number: "108", color: "text-red-600" },
              { service: "Fire", number: "101", color: "text-orange-600" },
              { service: "Tourist Helpline", number: "1363", color: "text-green-600" },
            ].map((contact) => (
              <div key={contact.service} className="text-center p-3 border rounded-lg">
                <div className="font-medium">{contact.service}</div>
                <div className={`text-xl font-bold ${contact.color}`}>{contact.number}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Cloud icon component (missing from lucide-react import)
const Cloud = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.002 4.002 0 003 15z"
    />
  </svg>
)
