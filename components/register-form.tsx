"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Shield } from "lucide-react"
import type { FarmerData } from "@/lib/auth"
import { useLanguage } from "@/lib/language-context"

interface RegisterFormProps {
  onBack: () => void
  onRegister: (farmerData: FarmerData) => void
}

export function RegisterForm({ onBack, onRegister }: RegisterFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    village: "",
    district: "",
    state: "",
    password: "",
    confirmPassword: "",
  })

  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password === formData.confirmPassword) {
      const farmerData: FarmerData = {
        name: formData.name,
        mobile: formData.mobile,
        village: formData.village,
        district: formData.district,
        state: formData.state,
        totalAnimals: 0,
      }
      onRegister(farmerData)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
            <div className="font-medium">
              {t("govt")} | {t("dept")}
            </div>
            <div>{t("helpline")}: 1800-XXX-XXXX</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center gap-3">
          {/* <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white shadow-md">
            <Shield className="h-7 w-7" />
          </div> */}  
         < div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white border">
  <img
    src="/IMG-20251219-WA0005.jpg"
    alt="NLHMS Logo"
    className="w-full h-full object-cover"
  />
</div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t("systemName")}</h1>
            <p className="text-sm text-gray-600 mt-0.5">{t("systemNameHindi")}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Button variant="ghost" onClick={onBack} className="mb-6 hover:bg-white shadow-sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t("backToLogin")}
          </Button>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">{t("farmerRegistration")}</h2>
            <p className="text-gray-600">{t("createAccount")}</p>
          </div>

          <Card className="bg-white border border-gray-200 p-8 shadow-lg rounded-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
                    {t("fullName")} <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder={t("enterFullName")}
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile" className="text-sm font-semibold text-gray-700">
                    {t("mobileNumber")} <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder={t("enterMobile")}
                    value={formData.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                    required
                    className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="village" className="text-sm font-semibold text-gray-700">
                    {t("village")} <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="village"
                    placeholder={t("enterVillage")}
                    value={formData.village}
                    onChange={(e) => handleChange("village", e.target.value)}
                    required
                    className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="district" className="text-sm font-semibold text-gray-700">
                    {t("district")} <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="district"
                    placeholder={t("enterDistrict")}
                    value={formData.district}
                    onChange={(e) => handleChange("district", e.target.value)}
                    required
                    className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="state" className="text-sm font-semibold text-gray-700">
                  {t("state")} <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="state"
                  placeholder={t("enterState")}
                  value={formData.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                  required
                  className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                    {t("password")} <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder={t("createPassword")}
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    required
                    className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">
                    {t("confirmPassword")} <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder={t("reEnterPassword")}
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    required
                    className="h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-base shadow-md hover:shadow-lg transition-all"
              >
                {t("createAccountBtn")}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-center text-gray-500 leading-relaxed">{t("termsConditions")}</p>
            </div>
          </Card>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">
            © 2025 {t("govt")} | {t("dept")} | {t("allRightsReserved")}
          </p>
        </div>
      </footer>
    </div>
  )
}
