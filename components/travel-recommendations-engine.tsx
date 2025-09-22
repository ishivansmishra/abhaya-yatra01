"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  MapPin,
  Star,
  Clock,
  Users,
  Camera,
  Shield,
  Navigation,
  Heart,
  Filter,
  Search,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Award,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TravelRecommendation {
  id: string
  name: string
  type: "temple" | "nature" | "cultural" | "adventure" | "food" | "shopping"
  description: string
  location: {
    lat: number
    lng: number
    address: string
    distance: string
  }
  safetyScore: number
  rating: number
  reviews: number
  estimatedTime: string
  bestTimeToVisit: string
  crowdLevel: "low" | "medium" | "high"
  safetyFeatures: string[]
  highlights: string[]
  warnings?: string[]
  images: string[]
  personalizedScore: number
  visitedBy: number
  lastUpdated: string
}

interface UserPreferences {
  interests: string[]
  safetyPriority: "low" | "medium" | "high"
  crowdPreference: "avoid" | "neutral" | "prefer"
  travelStyle: "solo" | "couple" | "family" | "group"
  budget: "budget" | "mid" | "luxury"
}

export function TravelRecommendationsEngine() {
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [userPreferences, setUserPreferences] = useState<UserPreferences>({
    interests: ["cultural", "temple", "nature"],
    safetyPriority: "high",
    crowdPreference: "avoid",
    travelStyle: "solo",
    budget: "mid",
  })

  // Mock recommendations data - in real app, this would come from ML engine
  const [recommendations] = useState<TravelRecommendation[]>([
    {
      id: "1",
      name: "Kamakhya Temple",
      type: "temple",
      description: "Ancient Hindu temple dedicated to Goddess Kamakhya, one of the 51 Shakti Peethas",
      location: {
        lat: 26.1833,
        lng: 91.75,
        address: "Nilachal Hill, Guwahati",
        distance: "8.2 km",
      },
      safetyScore: 92,
      rating: 4.6,
      reviews: 15420,
      estimatedTime: "2-3 hours",
      bestTimeToVisit: "6:00 AM - 8:00 PM",
      crowdLevel: "high",
      safetyFeatures: ["CCTV Surveillance", "Police Patrol", "Tourist Police", "Emergency Helpline"],
      highlights: ["Sacred Shakti Peetha", "Panoramic City View", "Ancient Architecture", "Spiritual Experience"],
      warnings: ["Steep climb required", "Crowded during festivals"],
      images: ["/kamakhya-temple.jpg"],
      personalizedScore: 95,
      visitedBy: 2840,
      lastUpdated: "2024-01-15",
    },
    {
      id: "2",
      name: "Brahmaputra River Cruise",
      type: "nature",
      description: "Scenic river cruise offering stunning views of the mighty Brahmaputra River",
      location: {
        lat: 26.1445,
        lng: 91.7362,
        address: "Fancy Bazaar Ghat, Guwahati",
        distance: "2.1 km",
      },
      safetyScore: 88,
      rating: 4.4,
      reviews: 8930,
      estimatedTime: "1-2 hours",
      bestTimeToVisit: "4:00 PM - 7:00 PM",
      crowdLevel: "medium",
      safetyFeatures: ["Life Jackets Provided", "Trained Crew", "Emergency Equipment", "Weather Monitoring"],
      highlights: ["Sunset Views", "River Dolphins", "Photography Opportunities", "Peaceful Experience"],
      warnings: ["Weather dependent", "Advance booking recommended"],
      images: ["/brahmaputra-river-cruise.jpg"],
      personalizedScore: 87,
      visitedBy: 1560,
      lastUpdated: "2024-01-14",
    },
    {
      id: "3",
      name: "Assam State Museum",
      type: "cultural",
      description: "Rich collection of Assamese art, culture, and historical artifacts",
      location: {
        lat: 26.1445,
        lng: 91.7362,
        address: "Dighalipukhuri, Guwahati",
        distance: "3.5 km",
      },
      safetyScore: 95,
      rating: 4.2,
      reviews: 3420,
      estimatedTime: "1.5-2 hours",
      bestTimeToVisit: "10:00 AM - 5:00 PM",
      crowdLevel: "low",
      safetyFeatures: ["Security Guards", "CCTV", "Controlled Entry", "Fire Safety"],
      highlights: ["Historical Artifacts", "Cultural Heritage", "Educational", "Air Conditioned"],
      images: ["/assam-state-museum.jpg"],
      personalizedScore: 82,
      visitedBy: 890,
      lastUpdated: "2024-01-13",
    },
    {
      id: "4",
      name: "Fancy Bazaar",
      type: "shopping",
      description: "Bustling traditional market for local handicrafts, silk, and Assamese products",
      location: {
        lat: 26.1158,
        lng: 91.7086,
        address: "Fancy Bazaar, Guwahati",
        distance: "1.8 km",
      },
      safetyScore: 75,
      rating: 4.0,
      reviews: 5670,
      estimatedTime: "2-4 hours",
      bestTimeToVisit: "10:00 AM - 8:00 PM",
      crowdLevel: "high",
      safetyFeatures: ["Police Patrol", "CCTV in main areas", "Tourist Help Desk"],
      highlights: ["Local Handicrafts", "Assam Silk", "Street Food", "Cultural Experience"],
      warnings: ["Crowded area", "Keep belongings secure", "Bargaining expected"],
      images: ["/fancy-bazaar-guwahati.jpg"],
      personalizedScore: 78,
      visitedBy: 3240,
      lastUpdated: "2024-01-15",
    },
    {
      id: "5",
      name: "Pobitora Wildlife Sanctuary",
      type: "nature",
      description: "Famous for one-horned rhinoceros and diverse wildlife in natural habitat",
      location: {
        lat: 26.25,
        lng: 91.95,
        address: "Pobitora, Morigaon District",
        distance: "45 km",
      },
      safetyScore: 85,
      rating: 4.5,
      reviews: 2180,
      estimatedTime: "Full day",
      bestTimeToVisit: "6:00 AM - 4:00 PM",
      crowdLevel: "low",
      safetyFeatures: ["Forest Guards", "Guided Tours", "Emergency Communication", "First Aid"],
      highlights: ["One-horned Rhino", "Bird Watching", "Elephant Safari", "Nature Photography"],
      warnings: ["Early morning start recommended", "Carry insect repellent"],
      images: ["/pobitora-wildlife-sanctuary-rhino.jpg"],
      personalizedScore: 90,
      visitedBy: 720,
      lastUpdated: "2024-01-12",
    },
  ])

  const [filteredRecommendations, setFilteredRecommendations] = useState(recommendations)

  useEffect(() => {
    filterRecommendations()
  }, [searchQuery, selectedFilter, userPreferences])

  const filterRecommendations = () => {
    let filtered = recommendations

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (rec) =>
          rec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          rec.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          rec.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Filter by type
    if (selectedFilter !== "all") {
      filtered = filtered.filter((rec) => rec.type === selectedFilter)
    }

    // Apply user preferences
    filtered = filtered.map((rec) => ({
      ...rec,
      personalizedScore: calculatePersonalizedScore(rec),
    }))

    // Sort by personalized score
    filtered.sort((a, b) => b.personalizedScore - a.personalizedScore)

    setFilteredRecommendations(filtered)
  }

  const calculatePersonalizedScore = (rec: TravelRecommendation): number => {
    let score = rec.rating * 20 // Base score from rating

    // Safety priority adjustment
    if (userPreferences.safetyPriority === "high") {
      score += rec.safetyScore * 0.3
    }

    // Crowd preference adjustment
    if (userPreferences.crowdPreference === "avoid" && rec.crowdLevel === "low") {
      score += 10
    } else if (userPreferences.crowdPreference === "prefer" && rec.crowdLevel === "high") {
      score += 10
    }

    // Interest matching
    if (userPreferences.interests.includes(rec.type)) {
      score += 15
    }

    return Math.min(100, Math.round(score))
  }

  const getSafetyColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100"
    if (score >= 75) return "text-yellow-600 bg-yellow-100"
    return "text-red-600 bg-red-100"
  }

  const getCrowdColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600 bg-green-100"
      case "medium":
        return "text-yellow-600 bg-yellow-100"
      case "high":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "temple":
        return <Heart className="h-4 w-4" />
      case "nature":
        return <MapPin className="h-4 w-4" />
      case "cultural":
        return <Award className="h-4 w-4" />
      case "shopping":
        return <Users className="h-4 w-4" />
      case "adventure":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <Star className="h-4 w-4" />
    }
  }

  const handleBookmark = (recId: string) => {
    toast({
      title: "Bookmarked",
      description: "Added to your travel wishlist",
    })
  }

  const handleGetDirections = (rec: TravelRecommendation) => {
    toast({
      title: "Opening Directions",
      description: `Getting route to ${rec.name}`,
    })
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-blue-600" />
            Personalized Travel Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search destinations, activities, or interests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All", icon: <Filter className="h-4 w-4" /> },
              { key: "temple", label: "Temples", icon: <Heart className="h-4 w-4" /> },
              { key: "nature", label: "Nature", icon: <MapPin className="h-4 w-4" /> },
              { key: "cultural", label: "Cultural", icon: <Award className="h-4 w-4" /> },
              { key: "shopping", label: "Shopping", icon: <Users className="h-4 w-4" /> },
              { key: "adventure", label: "Adventure", icon: <TrendingUp className="h-4 w-4" /> },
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

          {/* User Preferences Summary */}
          <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
            <div className="text-sm font-medium mb-2">Your Preferences:</div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Safety Priority: {userPreferences.safetyPriority}</Badge>
              <Badge variant="outline">Travel Style: {userPreferences.travelStyle}</Badge>
              <Badge variant="outline">Crowd: {userPreferences.crowdPreference}</Badge>
              <Badge variant="outline">Interests: {userPreferences.interests.join(", ")}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations List */}
      <div className="space-y-4">
        {filteredRecommendations.map((rec) => (
          <Card key={rec.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="md:flex">
                {/* Image */}
                <div className="md:w-1/3">
                  <img
                    src={rec.images[0] || "/placeholder.svg"}
                    alt={rec.name}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="md:w-2/3 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {getTypeIcon(rec.type)}
                        <h3 className="text-xl font-semibold">{rec.name}</h3>
                        <Badge className="bg-blue-100 text-blue-700">{rec.personalizedScore}% Match</Badge>
                      </div>
                      <p className="text-muted-foreground text-sm">{rec.description}</p>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{rec.rating}</span>
                      <span className="text-muted-foreground">({rec.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-blue-500" />
                      <span>{rec.location.distance}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-green-500" />
                      <span>{rec.estimatedTime}</span>
                    </div>
                    <Badge className={`text-xs ${getSafetyColor(rec.safetyScore)}`}>Safety: {rec.safetyScore}%</Badge>
                    <Badge className={`text-xs ${getCrowdColor(rec.crowdLevel)}`}>{rec.crowdLevel} crowd</Badge>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2">Highlights:</div>
                    <div className="flex flex-wrap gap-1">
                      {rec.highlights.slice(0, 4).map((highlight, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Safety Features */}
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2 flex items-center gap-1">
                      <Shield className="h-4 w-4 text-green-600" />
                      Safety Features:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {rec.safetyFeatures.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-green-600 border-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Warnings */}
                  {rec.warnings && rec.warnings.length > 0 && (
                    <div className="mb-4">
                      <div className="text-sm font-medium mb-2 flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        Important Notes:
                      </div>
                      <div className="space-y-1">
                        {rec.warnings.map((warning, index) => (
                          <div
                            key={index}
                            className="text-xs text-yellow-700 bg-yellow-50 dark:bg-yellow-950/20 p-2 rounded"
                          >
                            {warning}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button onClick={() => handleGetDirections(rec)} className="flex items-center gap-1">
                      <Navigation className="h-4 w-4" />
                      Get Directions
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleBookmark(rec.id)}
                      className="flex items-center gap-1"
                    >
                      <Heart className="h-4 w-4" />
                      Bookmark
                    </Button>
                    <Button variant="outline" className="flex items-center gap-1 bg-transparent">
                      <Camera className="h-4 w-4" />
                      View Photos
                    </Button>
                  </div>

                  {/* Additional Info */}
                  <div className="mt-4 pt-4 border-t text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Best time: {rec.bestTimeToVisit}</span>
                      <span>{rec.visitedBy} tourists visited this month</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Personalization Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Improve Your Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <div className="font-medium">Rate Your Visits</div>
                <div className="text-muted-foreground">
                  Rate places you visit to get better personalized suggestions
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <div className="font-medium">Update Preferences</div>
                <div className="text-muted-foreground">
                  Adjust your travel style and interests in settings for better matches
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <div className="font-medium">Share Feedback</div>
                <div className="text-muted-foreground">
                  Report safety concerns or share positive experiences to help other travelers
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
