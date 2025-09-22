import { LocationTrackingSystem } from "@/components/location-tracking-system"
import { DashboardHeader } from "@/components/dashboard-header"

export default function LocationPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl font-bold">Location Tracking</h1>
            <p className="text-muted-foreground">
              Real-time location monitoring and safety zone management for enhanced travel security
            </p>
          </div>
          <LocationTrackingSystem />
        </div>
      </main>
    </div>
  )
}
