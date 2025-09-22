"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Wallet, QrCode, Shield, CheckCircle, Download, Share2, Eye, EyeOff, Copy, Smartphone } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TouristID {
  id: string
  name: string
  email: string
  phone: string
  nationality: string
  passportNumber: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  travelPurpose: string
  validFrom: string
  validUntil: string
  verificationStatus: "verified" | "pending" | "expired"
  trustScore: number
  qrCode: string
  blockchainHash: string
  issueDate: string
  avatar?: string
}

export function DigitalIDWallet() {
  const { toast } = useToast()
  const [showQR, setShowQR] = useState(false)
  const [showSensitiveInfo, setShowSensitiveInfo] = useState(false)
  const [isValidating, setIsValidating] = useState(false)

  // Mock tourist data - in real app, this would come from authenticated user
  const [touristID] = useState<TouristID>({
    id: "AY-2024-001234",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91-9876543210",
    nationality: "Indian",
    passportNumber: "A1234567",
    emergencyContact: {
      name: "Priya Kumar",
      phone: "+91-9876543211",
      relationship: "Spouse",
    },
    travelPurpose: "Tourism & Cultural Exploration",
    validFrom: "2024-01-01",
    validUntil: "2024-12-31",
    verificationStatus: "verified",
    trustScore: 92,
    qrCode: "AY-QR-001234-VERIFIED",
    blockchainHash: "0x1a2b3c4d5e6f7890abcdef1234567890",
    issueDate: "2024-01-01",
    avatar: "/indian-tourist-male.jpg",
  })

  const handleQRToggle = () => {
    setShowQR(!showQR)
    toast({
      title: showQR ? "QR Code Hidden" : "QR Code Displayed",
      description: showQR ? "Your digital ID is now private" : "Show this QR code to verify your identity",
    })
  }

  const handleCopyID = () => {
    navigator.clipboard.writeText(touristID.id)
    toast({
      title: "ID Copied",
      description: "Tourist ID copied to clipboard",
    })
  }

  const handleValidateID = async () => {
    setIsValidating(true)
    // Simulate blockchain validation
    setTimeout(() => {
      setIsValidating(false)
      toast({
        title: "ID Validated",
        description: "Your digital ID is verified on blockchain",
      })
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "expired":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTrustScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const maskSensitiveData = (data: string, visibleChars = 4) => {
    if (showSensitiveInfo) return data
    return data.slice(0, visibleChars) + "*".repeat(data.length - visibleChars)
  }

  return (
    <div className="space-y-6">
      {/* Digital ID Card */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/20 to-transparent" />
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Digital Tourist ID
            </span>
            <Badge className={`${getStatusColor(touristID.verificationStatus)} text-white`}>
              {touristID.verificationStatus.toUpperCase()}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Section */}
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
              <AvatarImage src={touristID.avatar || "/placeholder.svg"} alt={touristID.name} />
              <AvatarFallback className="text-lg font-semibold">
                {touristID.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <div>
                <h3 className="text-xl font-bold">{touristID.name}</h3>
                <p className="text-muted-foreground">Tourist ID: {touristID.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-600" />
                <span className="text-sm">Blockchain Verified</span>
                <Badge variant="outline" className={getTrustScoreColor(touristID.trustScore)}>
                  Trust Score: {touristID.trustScore}%
                </Badge>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setShowSensitiveInfo(!showSensitiveInfo)}>
              {showSensitiveInfo ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>

          <Separator />

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <div className="text-sm font-medium text-muted-foreground">Email</div>
                <div className="text-sm">{maskSensitiveData(touristID.email, 3)}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Phone</div>
                <div className="text-sm">{maskSensitiveData(touristID.phone, 6)}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Nationality</div>
                <div className="text-sm">{touristID.nationality}</div>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <div className="text-sm font-medium text-muted-foreground">Passport Number</div>
                <div className="text-sm">{maskSensitiveData(touristID.passportNumber, 2)}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Travel Purpose</div>
                <div className="text-sm">{touristID.travelPurpose}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Valid Until</div>
                <div className="text-sm font-semibold text-green-600">{touristID.validUntil}</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Emergency Contact */}
          <div>
            <div className="text-sm font-medium text-muted-foreground mb-2">Emergency Contact</div>
            <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg">
              <div className="text-sm font-medium">{touristID.emergencyContact.name}</div>
              <div className="text-sm text-muted-foreground">
                {maskSensitiveData(touristID.emergencyContact.phone, 6)} ({touristID.emergencyContact.relationship})
              </div>
            </div>
          </div>

          <Separator />

          {/* QR Code Section */}
          <div className="text-center space-y-4">
            <Button onClick={handleQRToggle} className="w-full" variant={showQR ? "destructive" : "default"}>
              <QrCode className="h-4 w-4 mr-2" />
              {showQR ? "Hide QR Code" : "Show QR Code for Verification"}
            </Button>

            {showQR && (
              <div className="bg-white p-6 rounded-lg border-2 border-dashed border-gray-300 mx-auto max-w-xs">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="h-16 w-16 mx-auto mb-2 text-gray-600" />
                    <div className="text-xs text-gray-600 font-mono break-all">{touristID.qrCode}</div>
                  </div>
                </div>
                <div className="mt-4 text-xs text-center text-muted-foreground">Scan to verify tourist identity</div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <Button variant="outline" size="sm" onClick={handleCopyID}>
              <Copy className="h-4 w-4 mr-1" />
              Copy ID
            </Button>
            <Button variant="outline" size="sm" onClick={handleValidateID} disabled={isValidating}>
              {isValidating ? (
                <div className="h-4 w-4 mr-1 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
              ) : (
                <CheckCircle className="h-4 w-4 mr-1" />
              )}
              Validate
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-1" />
              Share
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Blockchain Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-green-600" />
            Blockchain Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="font-medium">Identity Verified</span>
            </div>
            <Badge variant="outline" className="text-green-600 border-green-600">
              Blockchain Secured
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium">Blockchain Hash</div>
            <div className="text-xs font-mono bg-gray-100 dark:bg-gray-800 p-2 rounded break-all">
              {touristID.blockchainHash}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="font-medium text-muted-foreground">Issue Date</div>
              <div>{touristID.issueDate}</div>
            </div>
            <div>
              <div className="font-medium text-muted-foreground">Last Verified</div>
              <div>2 minutes ago</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            How to Use Your Digital ID
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <div className="font-medium">Show QR Code</div>
                <div className="text-muted-foreground">
                  Display your QR code to authorities or service providers for instant verification
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <div className="font-medium">Verify Identity</div>
                <div className="text-muted-foreground">
                  Your ID is blockchain-verified and cannot be forged or duplicated
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <div className="font-medium">Emergency Access</div>
                <div className="text-muted-foreground">
                  Emergency contacts can access your ID information during critical situations
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
