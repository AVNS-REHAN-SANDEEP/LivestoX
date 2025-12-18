"use client"

import { useState, useEffect } from "react"
import { Home } from "@/components/home"
import { LoginForm } from "@/components/login-form"
import { RegisterForm } from "@/components/register-form"
import { Dashboard } from "@/components/dashboard"
import { auth, type FarmerData } from "@/lib/auth"

export default function Page() {
  const [view, setView] = useState<"home" | "login" | "register" | "dashboard">("home")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [farmerData, setFarmerData] = useState<FarmerData | null>(null)

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = auth.isAuthenticated()
      const data = auth.getFarmerData()
      setIsAuthenticated(authenticated)
      setFarmerData(data)
      if (authenticated) {
        setView("dashboard")
      }
    }
    checkAuth()
  }, [])

  const handleLogin = (data: FarmerData) => {
    auth.login(data)
    setIsAuthenticated(true)
    setFarmerData(data)
    setView("dashboard")
  }

  const handleLogout = () => {
    auth.logout()
    setIsAuthenticated(false)
    setFarmerData(null)
    setView("home")
  }

  if (view === "home") {
    return <Home onGetStarted={() => setView("login")} />
  }

  if (view === "dashboard" && isAuthenticated && farmerData) {
    return <Dashboard onLogout={handleLogout} farmerData={farmerData} />
  }

  return (
    <div className="min-h-screen bg-background">
      {view === "register" ? (
        <RegisterForm onBack={() => setView("login")} onRegister={handleLogin} />
      ) : (
        <LoginForm onLogin={handleLogin} onRegister={() => setView("register")} />
      )}
    </div>
  )
}
