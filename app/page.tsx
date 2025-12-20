// "use client"

// import { useState, useEffect } from "react"
// import { Home } from "@/components/home"
// import { LoginForm } from "@/components/login-form"
// import { RegisterForm } from "@/components/register-form"
// import { Dashboard } from "@/components/dashboard"
// import { auth, type FarmerData } from "@/lib/auth"

// export default function Page() {
//   const [view, setView] = useState<"home" | "login" | "register" | "dashboard">("home")
//   const [isAuthenticated, setIsAuthenticated] = useState(false)
//   const [farmerData, setFarmerData] = useState<FarmerData | null>(null)

//   useEffect(() => {
//     const checkAuth = () => {
//       const authenticated = auth.isAuthenticated()
//       const data = auth.getFarmerData()
//       setIsAuthenticated(authenticated)
//       setFarmerData(data)
//       if (authenticated) {
//         setView("dashboard")
//       }
//     }
//     checkAuth()
//   }, [])

//   const handleLogin = (data: FarmerData) => {
//     auth.login(data)
//     setIsAuthenticated(true)
//     setFarmerData(data)
//     setView("dashboard")
//   }

//   const handleLogout = () => {
//     auth.logout()
//     setIsAuthenticated(false)
//     setFarmerData(null)
//     setView("home")
//   }

//   if (view === "home") {
//     return <Home onGetStarted={() => setView("login")} />
//   }

//   if (view === "dashboard" && isAuthenticated && farmerData) {
//     return <Dashboard onLogout={handleLogout} farmerData={farmerData} />
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       {view === "register" ? (
//         <RegisterForm onBack={() => setView("login")} onRegister={handleLogin} />
//       ) : (
//         <LoginForm onLogin={handleLogin} onRegister={() => setView("register")} />
//       )}
//     </div>
//   )
// }


"use client"

import { useState, useEffect } from "react"
import { Home } from "@/components/home"
import { LoginForm } from "@/components/login-form"
import { RegisterForm } from "@/components/register-form"
import { Dashboard } from "@/components/dashboard"
import { VetDashboard } from "@/components/vet-dashboard"
import { AdminDashboard } from "@/components/admin-dashboard"
import { auth, type FarmerData } from "@/lib/auth"

export default function Page() {
  const [view, setView] = useState<"home" | "login" | "register" | "dashboard">("home")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [farmerData, setFarmerData] = useState<FarmerData | null>(null)
  const [userType, setUserType] = useState<"farmer" | "vet" | "admin">("farmer")

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = auth.isAuthenticated()
      const data = auth.getFarmerData()
      const type = localStorage.getItem("userType") as "farmer" | "vet" | "admin" || "farmer"
      
      setIsAuthenticated(authenticated)
      setFarmerData(data)
      setUserType(type)
      
      if (authenticated) {
        setView("dashboard")
      }
    }
    checkAuth()
  }, [])

  const handleLogin = (data: FarmerData) => {
    const type = localStorage.getItem("userType") as "farmer" | "vet" | "admin" || "farmer"
    
    auth.login(data)
    setIsAuthenticated(true)
    setFarmerData(data)
    setUserType(type)
    setView("dashboard")
  }

  const handleLogout = () => {
    auth.logout()
    localStorage.removeItem("userType")
    setIsAuthenticated(false)
    setFarmerData(null)
    setUserType("farmer")
    setView("home")
  }

  if (view === "home") {
    return <Home onGetStarted={() => setView("login")} />
  }

  if (view === "dashboard" && isAuthenticated && farmerData) {
    // Show different dashboard based on user type
    if (userType === "vet") {
      return <VetDashboard onLogout={handleLogout} vetData={farmerData} />
    }
    
    if (userType === "admin") {
      return <AdminDashboard onLogout={handleLogout} adminData={farmerData} />
    }
    
    // Default: Farmer dashboard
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
