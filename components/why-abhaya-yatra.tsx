import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Brain, MapPin, Users, Clock, Award } from "lucide-react"
import Image from "next/image"

export function WhyAbhayaYatra() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Safety",
      description:
        "Advanced machine learning algorithms analyze real-time data to predict and prevent potential safety threats before they occur.",
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description:
        "Your identity and travel data are protected with military-grade blockchain encryption, ensuring complete privacy and security.",
    },
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description:
        "GPS-enabled location monitoring with geofencing alerts keeps you and your loved ones informed of your safety status.",
    },
    {
      icon: Users,
      title: "Community Network",
      description:
        "Connect with verified local guides, fellow travelers, and emergency responders in your area for enhanced safety.",
    },
    {
      icon: Clock,
      title: "24/7 Emergency Response",
      description: "Instant access to emergency services with one-tap SOS functionality and automated alert systems.",
    },
    {
      icon: Award,
      title: "Trusted by Authorities",
      description:
        "Officially recognized and supported by tourism departments across Northeast India for authentic safety assurance.",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="secondary" className="mb-4">
            Why Choose AbhayaYatra
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Your Safety, Our Priority</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Experience the beauty of Northeast India with complete peace of mind. Our AI-powered platform combines
            cutting-edge technology with local expertise to ensure every journey is safe and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Image */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src="/happy-tourists-exploring-beautiful-northeastern-in.jpg"
                alt="Safe tourists exploring Northeast India"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden">
                <Image
                  src="/traditional-northeastern-indian-architecture-and-c.jpg"
                  alt="Northeast India cultural sites"
                  width={300}
                  height={200}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden">
                <Image
                  src="/scenic-mountain-landscapes-of-northeastern-india-w.jpg"
                  alt="Northeast India mountain landscapes"
                  width={300}
                  height={200}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right side - Features */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Advanced Safety Technology</h3>
              <p className="text-muted-foreground">
                Our platform leverages the latest in artificial intelligence and blockchain technology to create an
                unprecedented level of safety for travelers exploring the diverse regions of Northeast India.
              </p>
            </div>

            <div className="grid gap-4">
              {features.slice(0, 3).map((feature, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.slice(3).map((feature, index) => (
            <Card key={index + 3} className="text-center">
              <CardContent className="p-6">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">50K+</div>
            <div className="text-sm text-muted-foreground">Safe Journeys</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">8</div>
            <div className="text-sm text-muted-foreground">States Covered</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">Emergency Support</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">99.9%</div>
            <div className="text-sm text-muted-foreground">Safety Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}
