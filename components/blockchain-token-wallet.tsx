"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Wallet,
  Shield,
  Send,
  ArrowDownLeft,
  ArrowUpRight,
  Copy,
  QrCode,
  Star,
  Gift,
  Clock,
  CheckCircle,
  AlertTriangle,
  Coins,
  CreditCard,
} from "lucide-react"
import React, { useState, useEffect } from "react"

export function BlockchainTokenWallet() {
  const [walletAddress] = useState("0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4")
  const [balance, setBalance] = useState({ ayt: 0, usd: 0 })
  type Verification = { type: string; status: string; date?: string }
  const [transactions, setTransactions] = useState<any[]>([])
  const [identityScore, setIdentityScore] = useState<{ score: number; level: string; verifications: Verification[] }>({ score: 0, level: '', verifications: [] })

  useEffect(() => {
    async function load() {
      try {
        const [wRes, tRes] = await Promise.all([fetch('/api/wallet'), fetch('/api/transactions')])
        if (wRes.ok) {
          const w = await wRes.json()
          setBalance(w.balance || { ayt: 0, usd: 0 })
          setIdentityScore(w.identityScore || { score: 0, level: '' })
        }
        if (tRes.ok) {
          const t = (await tRes.json()) as any[]
          setTransactions(
            t.map((tx: any) => ({ ...tx, timestamp: new Date(tx.timestamp as unknown as string) }))
          )
        }
      } catch (err) {
        console.error('Failed to load wallet data', err)
      }
    }

    load()
  }, [])

  const [rewards] = useState([
    {
      id: 1,
      title: "Daily Safety Check",
      description: "Complete daily safety assessment",
      reward: 10,
      progress: 80,
      type: "daily",
    },
    {
      id: 2,
      title: "Location Sharing",
      description: "Share location for 24 hours",
      reward: 25,
      progress: 100,
      type: "completed",
    },
    {
      id: 3,
      title: "Emergency Contact Setup",
      description: "Add 3 emergency contacts",
      reward: 50,
      progress: 66,
      type: "progress",
    },
    {
      id: 4,
      title: "Travel Review",
      description: "Submit safety review for visited location",
      reward: 30,
      progress: 0,
      type: "available",
    },
  ])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getTransactionIcon = (type: string) => {
    return type === "earned" ? ArrowDownLeft : ArrowUpRight
  }

  const getTransactionColor = (type: string) => {
    return type === "earned" ? "text-primary" : "text-destructive"
  }

  return (
    <div className="space-y-6">
      {/* Wallet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Wallet className="h-5 w-5" />
              <span>AYT Token Balance</span>
            </CardTitle>
            <CardDescription>Your AbhayaYatra token wallet balance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">{balance.ayt.toLocaleString()} AYT</div>
              <div className="text-lg text-muted-foreground">≈ ${balance.usd.toFixed(2)} USD</div>
            </div>

            <div className="flex items-center justify-center space-x-4">
              <Button className="flex items-center space-x-2">
                <Send className="h-4 w-4" />
                <span>Send</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                <ArrowDownLeft className="h-4 w-4" />
                <span>Receive</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                <QrCode className="h-4 w-4" />
                <span>QR Code</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Identity Score</span>
            </CardTitle>
            <CardDescription>Blockchain identity verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold">{identityScore.score}%</div>
              <Badge variant="outline" className="bg-primary/10 text-primary">
                {identityScore.level}
              </Badge>
            </div>
            <Progress value={identityScore.score} className="h-3" />
            <div className="text-xs text-center text-muted-foreground">Higher scores unlock premium features</div>
          </CardContent>
        </Card>
      </div>

      {/* Wallet Address */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium">Wallet Address</p>
              <p className="text-sm text-muted-foreground font-mono">{walletAddress}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => copyToClipboard(walletAddress)}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="rewards">Earn Rewards</TabsTrigger>
          <TabsTrigger value="identity">Identity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Recent Transactions</span>
              </CardTitle>
              <CardDescription>Your AYT token transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction: any) => {
                  const Icon = getTransactionIcon((transaction as any).type as string)
                  return (
                    <div key={transaction.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full bg-background ${getTransactionColor(transaction.type)}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.timestamp.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${getTransactionColor(transaction.type)}`}>
                          {transaction.amount > 0 ? "+" : ""}
                          {transaction.amount} AYT
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          <Alert>
            <Gift className="h-4 w-4" />
            <AlertDescription>
              Earn AYT tokens by completing safety activities and contributing to the travel community!
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward) => (
              <Card key={reward.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{reward.title}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Coins className="h-4 w-4 text-primary" />
                      <span className="font-bold text-primary">{reward.reward} AYT</span>
                    </div>
                  </div>
                  <CardDescription>{reward.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{reward.progress}%</span>
                    </div>
                    <Progress value={reward.progress} className="h-2" />
                  </div>
                  <Button
                    variant={reward.progress === 100 ? "default" : "outline"}
                    size="sm"
                    className="w-full"
                    disabled={reward.progress === 100}
                  >
                    {reward.progress === 100 ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Completed
                      </>
                    ) : (
                      <>
                        <Star className="h-4 w-4 mr-2" />
                        {reward.type === "daily" ? "Continue" : "Start"}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="identity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Identity Verification</span>
              </CardTitle>
              <CardDescription>Blockchain-secured identity verification status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center space-y-4">
                <div className="space-y-2">
                  <div className="text-3xl font-bold">{identityScore.score}%</div>
                  <Badge variant="outline" className="bg-primary/10 text-primary text-sm px-3 py-1">
                    {identityScore.level}
                  </Badge>
                </div>
                <Progress value={identityScore.score} className="h-3" />
              </div>

              <div className="space-y-3">
                {identityScore.verifications.map((verification, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-3">
                      {verification.status === "verified" ? (
                        <CheckCircle className="h-5 w-5 text-primary" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-chart-4" />
                      )}
                      <div>
                        <p className="font-medium">{verification.type}</p>
                        {verification.date && (
                          <p className="text-sm text-muted-foreground">Verified on {verification.date}</p>
                        )}
                      </div>
                    </div>
                    <Badge variant={verification.status === "verified" ? "default" : "secondary"} className="text-xs">
                      {verification.status}
                    </Badge>
                  </div>
                ))}
              </div>

              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Complete biometric verification to unlock premium features and earn bonus tokens.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Wallet Security</CardTitle>
                <CardDescription>Manage your wallet security settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Shield className="h-4 w-4 mr-2" />
                  Backup Wallet
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Copy className="h-4 w-4 mr-2" />
                  Export Private Key
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Change PIN
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Transaction Settings</CardTitle>
                <CardDescription>Configure transaction preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Default Gas Fee</label>
                  <Input placeholder="0.001 ETH" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Auto-approve limit</label>
                  <Input placeholder="100 AYT" />
                </div>
                <Button className="w-full">Save Settings</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
