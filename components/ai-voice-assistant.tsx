"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Bot,
  User,
  Languages,
  MapPin,
  Shield,
  Phone,
  Clock,
  Zap,
  Heart,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import SpeechRecognition from "speech-recognition"

interface ChatMessage {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: string
  isVoice?: boolean
  language?: string
}

interface QuickPrompt {
  id: string
  text: string
  category: "safety" | "navigation" | "emergency" | "cultural" | "general"
  icon: React.ReactNode
}

export function AIVoiceAssistant() {
  const { toast } = useToast()
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your AI travel assistant. I can help you with safety information, directions, emergency contacts, and local guidance. How can I assist you today?",
      timestamp: new Date().toISOString(),
      language: "en",
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "hi", name: "Hindi", flag: "🇮🇳" },
    { code: "as", name: "Assamese", flag: "🇮🇳" },
    { code: "bn", name: "Bengali", flag: "🇧🇩" },
    { code: "te", name: "Telugu", flag: "🇮🇳" },
    { code: "ta", name: "Tamil", flag: "🇮🇳" },
    { code: "ml", name: "Malayalam", flag: "🇮🇳" },
    { code: "kn", name: "Kannada", flag: "🇮🇳" },
  ]

  const quickPrompts: QuickPrompt[] = [
    {
      id: "1",
      text: "What are the emergency numbers in Assam?",
      category: "emergency",
      icon: <Phone className="h-4 w-4" />,
    },
    {
      id: "2",
      text: "How do I get to Kamakhya Temple safely?",
      category: "navigation",
      icon: <MapPin className="h-4 w-4" />,
    },
    {
      id: "3",
      text: "What safety precautions should I take?",
      category: "safety",
      icon: <Shield className="h-4 w-4" />,
    },
    {
      id: "4",
      text: "Tell me about local customs and etiquette",
      category: "cultural",
      icon: <Heart className="h-4 w-4" />,
    },
    {
      id: "5",
      text: "What should I do if I feel unsafe?",
      category: "safety",
      icon: <Shield className="h-4 w-4" />,
    },
    {
      id: "6",
      text: "Where can I find medical help nearby?",
      category: "emergency",
      icon: <Heart className="h-4 w-4" />,
    },
  ]

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Initialize speech recognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = selectedLanguage === "en" ? "en-US" : "hi-IN"

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)

        toast({
          title: "Voice Recognized",
          description: `"${transcript}"`,
        })
      }

      recognitionRef.current.onerror = () => {
        setIsListening(false)
        toast({
          title: "Voice Recognition Error",
          description: "Could not recognize speech. Please try again.",
          variant: "destructive",
        })
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [selectedLanguage])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true)
      recognitionRef.current.start()

      toast({
        title: "Listening...",
        description: "Speak now, I'm listening",
      })
    } else {
      toast({
        title: "Voice Recognition Unavailable",
        description: "Your browser doesn't support voice recognition",
        variant: "destructive",
      })
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const speakMessage = (text: string) => {
    if ("speechSynthesis" in window) {
      // Stop any ongoing speech
      speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = selectedLanguage === "en" ? "en-US" : "hi-IN"
      utterance.rate = 0.9
      utterance.pitch = 1

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      speechSynthesis.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const sendMessage = async (messageText?: string) => {
    const text = messageText || inputMessage.trim()
    if (!text) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: text,
      timestamp: new Date().toISOString(),
      language: selectedLanguage,
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text)
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: aiResponse,
        timestamp: new Date().toISOString(),
        language: selectedLanguage,
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)

      // Auto-speak response if voice was used
      if (messageText) {
        speakMessage(aiResponse)
      }
    }, 1500)
  }

  const generateAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    if (message.includes("emergency") || message.includes("help") || message.includes("danger")) {
      return "🚨 For immediate emergencies, call:\n• Police: 100\n• Medical: 108\n• Fire: 101\n• Tourist Helpline: 1363\n\nI can also activate your SOS system if needed. Stay calm and follow safety protocols."
    }

    if (message.includes("kamakhya") || message.includes("temple")) {
      return "🏛️ Kamakhya Temple is about 8km from Guwahati city center. Safety tips:\n• Visit during daylight hours (6 AM - 8 PM)\n• Use official taxi services or app-based rides\n• Keep your belongings secure\n• Follow temple dress code\n• Stay hydrated and carry water"
    }

    if (message.includes("safety") || message.includes("precaution")) {
      return "🛡️ Essential safety tips for Assam:\n• Always inform someone about your travel plans\n• Keep emergency contacts handy\n• Avoid isolated areas after dark\n• Use registered accommodations\n• Keep copies of important documents\n• Stay updated on weather conditions\n• Respect local customs and traditions"
    }

    if (message.includes("medical") || message.includes("hospital") || message.includes("doctor")) {
      return "🏥 Nearby medical facilities:\n• Guwahati Medical College Hospital\n• NEMCARE Hospital\n• Apollo Clinic\n• Emergency: 108\n\nFor minor issues, there are pharmacies in Fancy Bazaar and Pan Bazaar areas. Always carry your medical insurance details."
    }

    if (message.includes("custom") || message.includes("culture") || message.includes("etiquette")) {
      return "🙏 Local customs in Assam:\n• Remove shoes before entering homes/temples\n• Use both hands when receiving/giving items\n• Dress modestly, especially at religious sites\n• Ask permission before photographing people\n• Try local cuisine but be cautious with street food\n• Learn basic Assamese greetings: 'Namaskar' (Hello)"
    }

    if (message.includes("weather") || message.includes("rain") || message.includes("monsoon")) {
      return "🌧️ Current weather advisory:\n• Monsoon season: June-September\n• Carry umbrella/raincoat\n• Avoid low-lying areas during heavy rain\n• Check flood warnings\n• Wear appropriate footwear\n• Keep electronics in waterproof bags"
    }

    if (message.includes("food") || message.includes("eat") || message.includes("restaurant")) {
      return "🍽️ Safe dining recommendations:\n• Try local Assamese thali at established restaurants\n• Paradise Restaurant, Guwahati Club are popular\n• Avoid street food initially\n• Drink bottled/boiled water\n• Check food hygiene ratings\n• Inform about allergies/dietary restrictions"
    }

    return "I'm here to help with your travel needs! I can assist with:\n• Emergency contacts and procedures\n• Safety guidelines and tips\n• Local navigation and directions\n• Cultural information and customs\n• Weather updates and advisories\n• Medical and dining recommendations\n\nWhat specific information would you like to know?"
  }

  const handleQuickPrompt = (prompt: QuickPrompt) => {
    sendMessage(prompt.text)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "emergency":
        return "bg-red-100 text-red-700 border-red-200"
      case "safety":
        return "bg-orange-100 text-orange-700 border-orange-200"
      case "navigation":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "cultural":
        return "bg-purple-100 text-purple-700 border-purple-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Language Selection */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5" />
            Language Selection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={selectedLanguage === lang.code ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLanguage(lang.code)}
                className="flex items-center gap-2"
              >
                <span>{lang.flag}</span>
                {lang.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Interface */}
      <Card className="h-[600px] flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-600" />
              AI Travel Assistant
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-green-600 border-green-600">
                Online
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={isSpeaking ? stopSpeaking : () => speakMessage(messages[messages.length - 1]?.content || "")}
              >
                {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            </div>
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "assistant" && (
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-blue-600" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-foreground"
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                    <div className="flex items-center justify-between mt-2 text-xs opacity-70">
                      <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
                      {message.isVoice && <Mic className="h-3 w-3" />}
                    </div>
                  </div>

                  {message.type === "user" && (
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div ref={messagesEndRef} />
          </ScrollArea>

          <Separator />

          {/* Quick Prompts */}
          <div className="p-4 border-t">
            <div className="text-sm font-medium mb-3">Quick Questions:</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {quickPrompts.slice(0, 4).map((prompt) => (
                <Button
                  key={prompt.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickPrompt(prompt)}
                  className={`justify-start text-left h-auto p-2 ${getCategoryColor(prompt.category)}`}
                >
                  <div className="flex items-center gap-2">
                    {prompt.icon}
                    <span className="text-xs">{prompt.text}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message or use voice..."
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={isListening ? stopListening : startListening}
                className={isListening ? "bg-red-50 border-red-500 text-red-600" : ""}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
              <Button onClick={() => sendMessage()} disabled={!inputMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
            {isListening && (
              <div className="mt-2 text-center">
                <Badge variant="outline" className="text-red-600 border-red-600 animate-pulse">
                  <Mic className="h-3 w-3 mr-1" />
                  Listening...
                </Badge>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Assistant Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            AI Assistant Capabilities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">24/7 Safety Guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium">Emergency Assistance</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Navigation Help</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium">Multilingual Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-pink-600" />
                <span className="text-sm font-medium">Cultural Guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-medium">Real-time Updates</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
