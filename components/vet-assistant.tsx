"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Mic, Bot, User } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function VetAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Namaste! I am your Vet Assistant. I can help you with animal health questions, vaccination reminders, and basic guidance. How can I assist you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [language, setLanguage] = useState("en")
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    // Simulate assistant response
    setTimeout(() => {
      const response = getAssistantResponse(input)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    }, 1000)

    setInput("")
  }

  const getAssistantResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()

    // Mock responses based on common queries
    if (lowerQuery.includes("vaccination") || lowerQuery.includes("vaccine")) {
      return "For cattle, the standard vaccination schedule includes: FMD (Foot and Mouth Disease) every 6 months, HS (Haemorrhagic Septicaemia) annually, and BQ (Black Quarter) annually. Please check your animal's vaccination record and contact your local veterinary officer for upcoming due dates."
    } else if (lowerQuery.includes("fever") || lowerQuery.includes("temperature")) {
      return "If your animal has fever, please check these signs: loss of appetite, reduced milk production, lethargy. Normal cattle temperature is 38-39°C. If fever persists for more than 24 hours, please contact your veterinary officer immediately. Keep the animal hydrated and in shade."
    } else if (lowerQuery.includes("milk") || lowerQuery.includes("production")) {
      return "To improve milk production: ensure proper nutrition with balanced feed, provide clean drinking water (40-50 liters daily), maintain regular milking schedule, reduce stress, and ensure the animal gets adequate rest. Regular health check-ups are important."
    } else if (lowerQuery.includes("pregnant") || lowerQuery.includes("pregnancy")) {
      return "Pregnant animals need special care: increase feed quantity by 25% in last 2 months, provide mineral supplements, reduce physical stress, and ensure regular veterinary check-ups. Gestation period for cattle is approximately 280 days (9 months)."
    } else {
      return "Thank you for your question. For specific health concerns, I recommend consulting with your nearest veterinary officer. You can also call our toll-free helpline at 1800-XXX-XXXX (available 24x7) for immediate assistance. Is there anything else I can help you with?"
    }
  }

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // Simulate voice input (UI only)
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false)
        setInput("What are the symptoms of foot and mouth disease?")
      }, 2000)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend()
    }
  }

  return (
    <Card className="shadow-md h-[600px] flex flex-col">
      <CardHeader className="border-b bg-primary text-primary-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            <CardTitle className="text-lg">Ask Vet Assistant</CardTitle>
          </div>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-32 bg-primary-foreground text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="hi">हिंदी</SelectItem>
              <SelectItem value="te">తెలుగు</SelectItem>
              <SelectItem value="ta">தமிழ்</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-xs opacity-90 mt-1">Government Livestock Helpline Assistant</p>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>
            <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : "text-left"}`}>
              <div
                className={`inline-block rounded-lg px-4 py-2 ${
                  message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {message.timestamp.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </CardContent>

      <div className="p-4 border-t bg-muted/30">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Input
              placeholder="Ask in your local language..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-12"
            />
            <Button
              size="icon"
              variant="ghost"
              className={`absolute right-1 top-1/2 -translate-y-1/2 ${
                isListening ? "text-destructive" : "text-muted-foreground"
              }`}
              onClick={handleVoiceInput}
            >
              <Mic className={`h-4 w-4 ${isListening ? "animate-pulse" : ""}`} />
            </Button>
          </div>
          <Button onClick={handleSend} className="px-4">
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">Available in English, Hindi, Telugu, and Tamil</p>
      </div>
    </Card>
  )
}
