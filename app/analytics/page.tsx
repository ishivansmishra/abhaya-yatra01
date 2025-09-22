import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { DashboardHeader } from "@/components/dashboard-header"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl font-bold">Safety Analytics</h1>
            <p className="text-muted-foreground">
              Comprehensive insights into travel safety patterns, risk analysis, and platform performance
            </p>
          </div>
          <AnalyticsDashboard />
        </div>
      </main>
    </div>
  )
}
