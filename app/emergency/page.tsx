import { EmergencySOSSystem } from "@/components/emergency-sos-system"
import { DashboardHeader } from "@/components/dashboard-header"

export default function EmergencyPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl font-bold text-destructive">Emergency SOS System</h1>
            <p className="text-muted-foreground">
              Instant emergency response and safety assistance when you need it most
            </p>
          </div>
          <EmergencySOSSystem />
        </div>
      </main>
    </div>
  )
}
