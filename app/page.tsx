import { DashboardHeader } from "@/components/dashboard-header"
import { HeroSection } from "@/components/hero-section"
import { SafetyMetrics } from "@/components/safety-metrics"
import { QuickActions } from "@/components/quick-actions"
import { RecentActivity } from "@/components/recent-activity"
import { LocationStatus } from "@/components/location-status"
import { WhyAbhayaYatra } from "@/components/why-abhaya-yatra"
import { FeaturesShowcase } from "@/components/features-showcase"
import { Footer } from "@/components/footer"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <HeroSection />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Safety Metrics */}
          <div className="lg:col-span-2 space-y-6">
            <SafetyMetrics />
            <RecentActivity />
          </div>

          {/* Right Column - Quick Actions & Status */}
          <div className="space-y-6">
            <LocationStatus />
            <QuickActions />
          </div>
        </div>
      </main>

      {/* Why AbhayaYatra section */}
      <WhyAbhayaYatra />

      <FeaturesShowcase />

      {/* Footer */}
      <Footer />
    </div>
  )
}
