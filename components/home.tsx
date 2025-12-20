"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  Activity,
  TrendingDown,
  Users,
  BarChart3,
  Mic,
  MessageCircle,
  X,
  Send,
  CalendarDays,
  Sparkles,
  Network,
  Smartphone,
  FileCheck,
  Building2,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/lib/language-context"

const HERO_IMAGES = [
  {
    url: "/healthy-indian-cattle-grazing-in-green-field.jpg",
    alt: "Healthy cattle in farm",
  },
  {
    url: "/veterinarian-examining-cow-in-rural-india.jpg",
    alt: "Vet examining animals",
  },
  {
    url: "/indian-rural-farm-with-livestock.jpg",
    alt: "Rural farm scene",
  },
]

const LIVE_UPDATES = [
  { text: "RFID tag scanned – Animal ID #A1023 – Telangana", time: "2 min ago" },
  { text: "Early infection detected – Vet notified", time: "5 min ago" },
  { text: "Vaccination completed – Maharashtra", time: "8 min ago" },
  { text: "Health check scheduled – Animal ID #B2047 – Karnataka", time: "12 min ago" },
  { text: "RFID tag scanned – Animal ID #C3056 – Andhra Pradesh", time: "15 min ago" },
]

const IMPACT_STORIES = [
  {
    titleKey: "successStory1Title",
    textKey: "successStory1Text",
    locationKey: "successStory1Location",
    outcome: "Saved",
    date: "15 Jan 2025",
    animalType: "Cow",
    image: "/the-brown-cow-is-cleaning-the-calf-photo.jfif",
  },
  {
    titleKey: "successStory2Title",
    textKey: "successStory2Text",
    locationKey: "successStory2Location",
    outcome: "Treated",
    date: "12 Jan 2025",
    animalType: "Buffalo",
    image: "/08911e1851e6062ee7a6505375adca7d.jpg",
  },
  {
    titleKey: "successStory3Title",
    textKey: "successStory3Text",
    locationKey: "successStory3Location",
    outcome: "Saved",
    date: "8 Jan 2025",
    animalType: "Goat",
    image: "/shutterstock-1079119412-goat-farming-1-a7j9r.avif",
  },
  {
    titleKey: "successStory4Title",
    textKey: "successStory4Text",
    locationKey: "successStory4Location",
    outcome: "Monitored",
    date: "5 Jan 2025",
    animalType: "Cow",
    image: "/Krishnayan-Gaushala-6-1140x666.png",
  },
]

const BENEFITS = [
  {
    icon: Shield,
    title: "Centralized Health Records",
    description: "Complete digital health history for every registered animal",
  },
  {
    icon: Activity,
    title: "Early Disease Detection",
    description: "Real-time monitoring helps catch diseases before they spread",
  },
  {
    icon: TrendingDown,
    title: "Reduced Livestock Loss",
    description: "Timely intervention saves animals and protects farmer income",
  },
  {
    icon: Users,
    title: "Better Vet Coordination",
    description: "Seamless connection between farmers and veterinary services",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Policy Support",
    description: "Government insights for better livestock health programs",
  },
]

const ROADMAP = [
  {
    title: "AI-based disease prediction",
    status: "In Development",
    quarter: "Q4 2025",
    department: "Ministry of Agriculture",
    description: "Advanced ML algorithms to predict disease outbreaks before symptoms appear",
    icon: "sparkles",
  },
  {
    title: "Regional language voice assistant",
    status: "Planned",
    quarter: "Q4 2025",
    department: "Digital India Initiative",
    description: "Voice-enabled assistance in 22 Indian languages for farmers",
    icon: "network",
  },
  {
    title: "Integration with government veterinary systems",
    status: "Planned",
    quarter: "Q4 2025",
    department: "Department of Animal Husbandry",
    description: "Seamless data sharing with state veterinary departments",
    icon: "building",
  },
  {
    title: "Mobile app support",
    status: "Coming Soon",
    quarter: "Q1 2026",
    department: "National Informatics Centre",
    description: "Native Android and iOS apps for offline functionality",
    icon: "smartphone",
  },
]

const FAQS = [
  {
    question: "What is RFID-based livestock tracking?",
    answer:
      "RFID (Radio Frequency Identification) uses small electronic tags attached to animals. When scanned, these tags instantly provide the animal's complete health records, vaccination history, and current status.",
  },
  {
    question: "Is this system usable by small farmers?",
    answer:
      "Yes! The system is designed for farmers of all sizes. Registration is free, and the interface is available in multiple regional languages. Government support is available through toll-free helpline: 1800-XXX-XXXX.",
  },
  {
    question: "Does it require internet all the time?",
    answer:
      "Basic RFID scanning works offline. Data syncs automatically when internet is available. Critical alerts are sent via SMS even without internet.",
  },
  {
    question: "How is animal data protected?",
    answer:
      "All data is stored on secure government servers following national data protection guidelines. Only authorized farmers and veterinarians can access specific animal records.",
  },
]

export function Home({ onGetStarted }: { onGetStarted: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentStory, setCurrentStory] = useState(0)
  const [chatOpen, setChatOpen] = useState(false)
  const [language, setLanguage] = useState("en")
  const [message, setMessage] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const { t } = useLanguage()

  // Auto-scroll hero images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % IMPACT_STORIES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [IMPACT_STORIES.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)

  const nextStory = () => setCurrentStory((prev) => (prev + 1) % IMPACT_STORIES.length)
  const prevStory = () => setCurrentStory((prev) => (prev - 1 + IMPACT_STORIES.length) % IMPACT_STORIES.length)

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessage("")
    }
  }

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
    // Simulate recording for 2 seconds
    if (!isRecording) {
      setTimeout(() => setIsRecording(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="bg-gradient-to-r from-blue-700 to-blue-800 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
            <div>Government of India | Department of Animal Husbandry & Dairying</div>
            <div>Toll-Free Helpline: 1800-XXX-XXXX</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
              <Shield className="h-6 w-6" />
            </div> */} 

            <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white border">
  <img
    src="/IMG-20251219-WA0005.jpg"
    alt="NLHMS Logo"
    className="w-full h-full object-cover"
  />
</div>

        <div>
              <h1 className="text-xl font-bold text-gray-900">National Livestock Health Monitoring System</h1>
              <p className="text-sm text-gray-600">పశువుల ఆరోగ్య పర్యవేక్షణ వ్యవస్థ</p>
            </div>
          </div>
          <Button onClick={onGetStarted} className="bg-blue-600 hover:bg-blue-700">
            Login / Register
          </Button>
        </div>
      </header>

      {/* Hero Section with Carousel */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="relative h-full">
          {HERO_IMAGES.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img src={image.url || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            </div>
          ))}
        </div>

        {/* Hero Content Overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-2xl">
              <h2 className="text-5xl font-bold text-white mb-4 text-balance">
                Digital Health Records for Every Animal
              </h2>
              <p className="text-xl text-white/90 mb-8">Early disease detection • Better treatment • Safer livestock</p>
              <Button onClick={onGetStarted} size="lg" className="bg-green-600 hover:bg-green-700 text-lg">
                Get Started Today
              </Button>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-8" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Live Updates Ticker */}
      <section className="bg-blue-50 border-y border-blue-100 py-3 overflow-hidden">
        <div className="flex items-center gap-8 animate-scroll">
          <span className="text-sm font-semibold text-blue-900 whitespace-nowrap flex-shrink-0">🔴 LIVE UPDATES:</span>
          {[...LIVE_UPDATES, ...LIVE_UPDATES].map((update, index) => (
            <span key={index} className="text-sm text-blue-800 whitespace-nowrap flex-shrink-0">
              {update.text} <span className="text-blue-600 text-xs">({update.time})</span>
              {index < LIVE_UPDATES.length * 2 - 1 && <span className="mx-4 text-blue-400">•</span>}
            </span>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">{t("realImpact")}</h2>
          <p className="text-gray-600 text-center mb-12">{t("impactSubtitle")}</p>

          <div className="relative max-w-5xl mx-auto">
            {/* Carousel Container */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {IMPACT_STORIES.map((story, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${
                    index === currentStory ? "opacity-100 relative" : "opacity-0 absolute inset-0"
                  }`}
                >
                  <div className="grid md:grid-cols-2 gap-0 bg-white">
                    {/* Image Side */}
                    <div className="relative h-80 md:h-auto">
                      <img
                        src={story.image || "/placeholder.svg"}
                        alt={t(story.titleKey)}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span
                          className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                            story.outcome === "Saved"
                              ? "bg-green-500 text-white"
                              : story.outcome === "Treated"
                                ? "bg-blue-500 text-white"
                                : "bg-orange-500 text-white"
                          }`}
                        >
                          {story.outcome}
                        </span>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-gray-500">{story.date}</span>
                        <span className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                          {story.animalType}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-4 text-balance">{t(story.titleKey)}</h3>
                      <p className="text-gray-600 leading-relaxed mb-6 text-pretty">{t(story.textKey)}</p>

                      <div className="flex items-center text-sm text-gray-500">
                        <span className="mr-2">📍</span>
                        <span>{t(story.locationKey)}</span>
                      </div>

                      {/* Progress Indicator */}
                      <div className="flex gap-2 mt-8">
                        {IMPACT_STORIES.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentStory(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === currentStory ? "bg-blue-600 w-12" : "bg-gray-300 w-8"
                            }`}
                            aria-label={`Go to story ${idx + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevStory}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 rounded-full p-3 shadow-lg transition-all z-10"
              aria-label="Previous story"
            >
              <ChevronLeft className="h-6 w-6 text-gray-700" />
            </button>
            <button
              onClick={nextStory}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 rounded-full p-3 shadow-lg transition-all z-10"
              aria-label="Next story"
            >
              <ChevronRight className="h-6 w-6 text-gray-700" />
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Why Use This System?</h2>
          <p className="text-gray-600 text-center mb-12">Benefits for farmers, veterinarians, and officials</p>

          <div className="grid md:grid-cols-5 gap-6">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <CardContent>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <CalendarDays className="w-4 h-4" />
              {t("roadmap")}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">{t("futureEnhancements")}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">{t("roadmapSubtitle")}</p>
          </div>

          <div className="mt-12 relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-green-500 to-blue-400 hidden md:block"></div>

            <div className="space-y-8">
              {ROADMAP.map((item, index) => {
                const IconComponent =
                  item.icon === "sparkles"
                    ? Sparkles
                    : item.icon === "network"
                      ? Network
                      : item.icon === "building"
                        ? Building2
                        : item.icon === "smartphone"
                          ? Smartphone
                          : FileCheck

                return (
                  <div key={index} className="relative">
                    {/* Timeline dot */}
                    <div className="absolute left-5 w-8 h-8 bg-white border-4 border-blue-500 rounded-full hidden md:flex items-center justify-center z-10">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>

                    <Card className="md:ml-20 border-2 hover:border-blue-300 transition-all hover:shadow-xl">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-4 mb-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                <IconComponent className="w-6 h-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                                <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                  <Building2 className="w-3 h-3" />
                                  <span>{item.department}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2 flex-shrink-0">
                            <span
                              className={`px-4 py-1.5 rounded-full text-xs font-bold border-2 ${
                                item.status === "In Development"
                                  ? "bg-yellow-50 text-yellow-800 border-yellow-300"
                                  : item.status === "Coming Soon"
                                    ? "bg-blue-50 text-blue-800 border-blue-300"
                                    : "bg-gray-50 text-gray-700 border-gray-300"
                              }`}
                            >
                              {item.status}
                            </span>
                            <span className="text-sm font-semibold text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
                              {item.quarter}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Government commitment footer */}
          <div className="mt-12 p-6 bg-blue-50 border-2 border-blue-200 rounded-xl text-center">
            <p className="text-blue-900 font-semibold text-lg mb-2">🇮🇳 Government of India Commitment</p>
            <p className="text-blue-800 text-sm">
              Part of the National Digital Livestock Mission under the Ministry of Agriculture & Farmers Welfare
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center mb-12">Common questions about the livestock health system</p>

          <Accordion type="single" collapsible className="space-y-4">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {chatOpen ? (
          <Card className="w-80 h-96 flex flex-col shadow-2xl">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-4 rounded-t-lg flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Ask Vet Assistant</h3>
                <p className="text-xs text-white/80">Ask in your language</p>
              </div>
              <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 rounded-full p-1">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 border-b">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                  <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                  <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
              <div className="bg-blue-100 rounded-lg p-3 mb-3">
                <p className="text-sm text-gray-800">
                  Hello! I'm your virtual vet assistant. How can I help you today?
                </p>
              </div>
            </div>

            <div className="p-4 border-t bg-white">
              <div className="flex items-center gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your question..."
                  className="flex-1"
                />
                <button
                  onClick={handleVoiceInput}
                  className={`p-2 rounded-full transition-colors ${
                    isRecording ? "bg-red-500 text-white animate-pulse" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  aria-label="Voice input"
                >
                  <Mic className="h-5 w-5" />
                </button>
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                  aria-label="Send message"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Card>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-shadow group"
            aria-label="Open chat assistant"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              Ask in your language
            </span>
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  )
}
