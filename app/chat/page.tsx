import { TravelAssistantChat } from "@/components/travel-assistant-chat"
import { DashboardHeader } from "@/components/dashboard-header"

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl font-bold">AI Travel Assistant</h1>
            <p className="text-muted-foreground">
              Get personalized travel guidance, safety recommendations, and real-time assistance
            </p>
          </div>
          <TravelAssistantChat />
        </div>
      </main>
    </div>
  )
}
