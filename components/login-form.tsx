"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Shield, Award, TrendingUp, Clock } from "lucide-react"
import type { FarmerData } from "@/lib/auth"
import { useLanguage } from "@/lib/language-context"

interface LoginFormProps {
  onLogin: (farmerData: FarmerData) => void
  onRegister: () => void
}

export function LoginForm({ onLogin, onRegister }: LoginFormProps) {
  const { t } = useLanguage()
  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [currentStory, setCurrentStory] = useState(0)

  const successStories = [
    {
      titleKey: "successStory1Title",
      textKey: "successStory1Text",
      locationKey: "successStory1Location",
      impact: "20",
      impactLabel: "Cattle Saved",
      icon: Award,
      color: "from-emerald-500 to-green-600",
      bgColor: "bg-gradient-to-br from-emerald-50 to-green-50",
    },
    {
      titleKey: "successStory2Title",
      textKey: "successStory2Text",
      locationKey: "successStory2Location",
      impact: "85%",
      impactLabel: "Increase",
      icon: TrendingUp,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50",
    },
    {
      titleKey: "successStory3Title",
      textKey: "successStory3Text",
      locationKey: "successStory3Location",
      impact: "7",
      impactLabel: "Days Processing",
      icon: Clock,
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
    },
    {
      titleKey: "successStory4Title",
      textKey: "successStory4Text",
      locationKey: "successStory4Location",
      impact: "60%",
      impactLabel: "Cost Reduction",
      icon: Award,
      color: "from-orange-500 to-red-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % successStories.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [successStories.length])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mobile && password) {
      const farmerData: FarmerData = {
        name: "Ramesh Kumar",
        mobile: mobile,
        village: "Khandala",
        district: "Satara",
        state: "Maharashtra",
        totalAnimals: 47,
      }
      onLogin(farmerData)
    }
  }

  const story = successStories[currentStory]
  const StoryIcon = story.icon

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-gray-50">
      <header className="border-b bg-white shadow-sm relative z-10">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
            <div className="font-medium">
              {t("govt")} | {t("dept")}
            </div>
            <div>{t("helpline")}: 1800-XXX-XXXX</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center gap-3">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white shadow-md">
            <Shield className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t("systemName")}</h1>
            <p className="text-sm text-gray-600 mt-0.5">{t("systemNameHindi")}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">{t("farmerLogin")}</h2>
            <p className="text-gray-600">{t("accessRecords")}</p>
          </div>

          <Card className="bg-white border border-gray-200 p-8 shadow-lg rounded-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mobile" className="text-sm font-semibold text-gray-700">
                  {t("mobileNumber")} <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder={t("enterMobile")}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                  className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                  {t("password")} <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={t("enterPassword")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-base shadow-md hover:shadow-lg transition-all"
              >
                {t("loginToDashboard")}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {t("newFarmer")}{" "}
                <button
                  onClick={onRegister}
                  className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                >
                  {t("registerHere")}
                </button>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                <p className="text-xs text-center text-gray-700">
                  {t("technicalAssistance")} <span className="font-semibold text-blue-700">1800-XXX-XXXX</span>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">
            © 2025 {t("govt")} | {t("dept")} | {t("allRightsReserved")}
          </p>
        </div>
      </footer>
    </div>
  )
}
