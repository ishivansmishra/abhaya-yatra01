import { BlockchainTokenWallet } from "@/components/blockchain-token-wallet"
import { DashboardHeader } from "@/components/dashboard-header"

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl font-bold">AYT Token Wallet</h1>
            <p className="text-muted-foreground">
              Secure blockchain-based wallet for AbhayaYatra tokens and identity verification
            </p>
          </div>
          <BlockchainTokenWallet />
        </div>
      </main>
    </div>
  )
}
