"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, User, Send, Loader2, MapPin, Shield, AlertTriangle, Clock } from "lucide-react"
import { useState } from "react"

export function TravelAssistantChat() {
  const [input, setInput] = useState("")

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && status !== "in_progress") {
      sendMessage({ text: input })
      setInput("")
    }
  }

  const quickPrompts = [
    {
      text: "What are the safest areas to visit in Mumbai?",
      icon: Shield,
      category: "Safety",
    },
    {
      text: "Find nearby restaurants with good reviews",
      icon: MapPin,
      category: "Places",
    },
    {
      text: "What's the weather forecast for today?",
      icon: AlertTriangle,
      category: "Weather",
    },
    {
      text: "Emergency contacts and procedures",
      icon: AlertTriangle,
      category: "Emergency",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Quick Prompts */}
      {messages.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-primary" />
              <span>Quick Start</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {quickPrompts.map((prompt, index) => {
                const Icon = prompt.icon
                return (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 flex items-start space-x-3 text-left bg-transparent"
                    onClick={() => {
                      setInput(prompt.text)
                      sendMessage({ text: prompt.text })
                    }}
                  >
                    <Icon className="h-5 w-5 text-primary mt-0.5" />
                    <div className="space-y-1">
                      <Badge variant="secondary" className="text-xs">
                        {prompt.category}
                      </Badge>
                      <div className="text-sm">{prompt.text}</div>
                    </div>
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Chat Messages */}
      <Card className="h-[500px] flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2">
            <Bot className="h-5 w-5 text-primary" />
            <span>Travel Assistant</span>
            <Badge variant="outline" className="ml-auto">
              {status === "in_progress" ? "Thinking..." : "Ready"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col space-y-4">
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <Bot className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <p>Hello! I'm your AI travel assistant.</p>
                  <p className="text-sm">Ask me about safety, places to visit, weather, or emergency procedures.</p>
                </div>
              )}

              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  {message.parts.map((part, partIndex) => {
                    if (part.type === "text") {
                      return (
                        <div
                          key={partIndex}
                          className={`flex items-start space-x-3 ${
                            message.role === "user" ? "flex-row-reverse space-x-reverse" : ""
                          }`}
                        >
                          <div
                            className={`p-2 rounded-full ${
                              message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                          </div>
                          <div
                            className={`flex-1 p-3 rounded-lg ${
                              message.role === "user" ? "bg-primary text-primary-foreground ml-12" : "bg-muted mr-12"
                            }`}
                          >
                            <div className="whitespace-pre-wrap text-sm">{part.text}</div>
                            <div className="flex items-center space-x-1 mt-2 opacity-70">
                              <Clock className="h-3 w-3" />
                              <span className="text-xs">
                                {new Date(message.createdAt || Date.now()).toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      )
                    }
                    return null
                  })}
                </div>
              ))}

              {status === "in_progress" && (
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-full bg-muted text-muted-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex-1 p-3 rounded-lg bg-muted mr-12">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="flex space-x-2 pt-4 border-t border-border">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about safety, places, weather, or emergency procedures..."
              disabled={status === "in_progress"}
              className="flex-1"
            />
            <Button type="submit" disabled={status === "in_progress" || !input.trim()}>
              {status === "in_progress" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
