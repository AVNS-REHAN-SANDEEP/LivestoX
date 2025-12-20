// "use client"

// import { Button } from "@/components/ui/button"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { Shield, LogOut, Globe, Menu, X } from "lucide-react"
// import Link from "next/link"
// import { useLanguage } from "@/lib/language-context"
// import { useState } from "react"
// import { LoginForm } from "@/components/login-form" 

// interface NavbarProps {
//   isLoggedIn: boolean
//   onLogout?: () => void
//   farmerName?: string
//   farmerData?: {
//     mobile: string
//     village: string
//     district: string
//     state: string
//     totalAnimals: number
//   }
// }

// export function Navbar({ isLoggedIn, onLogout, farmerName = "Farmer", farmerData }: NavbarProps) {
//   const { language, setLanguage, t } = useLanguage()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   const languageDisplay: Record<string, string> = {
//     en: "English",
//     hi: "हिंदी",
//     te: "తెలుగు",
//     ta: "தமிழ்",
//   }

//   const languages = [
//     { code: "en", label: t("english") },
//     { code: "hi", label: t("hindi") },
//     { code: "te", label: t("telugu") },
//     { code: "ta", label: t("tamil") },
//   ]

//   return (
//     <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
//       {/* Top Government Banner */}
//       <div className="bg-gradient-to-r from-blue-700 to-blue-800 text-white py-2 px-4">
//         <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
//           <div className="flex items-center gap-2">
//             <span className="hidden sm:inline">{t("govt")}</span>
//             <span className="sm:inline hidden">|</span>
//             <span>{t("dept")}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="hidden sm:inline">{t("tollFree")}:</span>
//             <span className="font-semibold">1800-XXX-XXXX</span>
//           </div>
//         </div>
//       </div>

//       {/* Main Navigation */}
//       <div className="max-w-7xl mx-auto px-4 py-3">
//         <div className="flex items-center justify-between">
//           {/* Logo and App Name */}
//           <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
//             {/* <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-green-600 rounded-lg flex items-center justify-center text-white">
//               <Shield className="h-6 w-6" />
//             </div> */}
          
//          <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white border">
//   <img
//     src="/IMG-20251219-WA0005.jpg"
//     alt="NLHMS Logo"
//     className="w-full h-full object-cover"
//   />
// </div>
//             <div>
//               <h1 className="text-lg font-bold text-gray-900 leading-tight">NLHMS</h1>
//               <p className="text-xs text-gray-600">{t("systemNameHindi")}</p>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-6">
//             <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
//               {t("home")}
//             </Link>
//             <Link href="#about" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
//               {t("about")}
//             </Link>
//             <Link href="#mission" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
//               {t("mission")}
//             </Link>
//             <Link href="#impact" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
//               {t("impact")}
//             </Link>
//             <Link href="#help" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
//               {t("help")}
//             </Link>
//           </nav>

//           {/* Right Side Actions */}
//           <div className="flex items-center gap-3">
//             {/* Language Switcher */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="outline" size="sm" className="gap-2 hidden sm:flex bg-transparent">
//                   <Globe className="h-4 w-4" />
//                   <span className="text-xs">{languageDisplay[language]}</span>
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end">
//                 <DropdownMenuLabel>{t("selectLanguage")}</DropdownMenuLabel>
//                 <DropdownMenuSeparator />
//                 {languages.map((lang) => (
//                   <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code as "en" | "hi" | "te" | "ta")}>
//                     {lang.label}
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>

//             {/* Farmer Profile or Login */}
//             {isLoggedIn ? (
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button variant="outline" size="sm" className="gap-2 bg-transparent">
//                     <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white text-xs font-semibold">
//                       {farmerName.charAt(0).toUpperCase()}
//                     </div>
//                     <span className="hidden sm:inline text-sm">{farmerName}</span>
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="w-64">
//                   <DropdownMenuLabel>Farmer Profile</DropdownMenuLabel>
//                   <DropdownMenuSeparator />
//                   <div className="px-2 py-3 space-y-2 text-sm">
//                     <div className="font-semibold text-base">{farmerName}</div>
//                     {farmerData && (
//                       <>
//                         <div className="text-gray-600">
//                           <span className="text-gray-500">Mobile:</span> {farmerData.mobile}
//                         </div>
//                         <div className="text-gray-600">
//                           <span className="text-gray-500">Location:</span> {farmerData.village}, {farmerData.district}
//                         </div>
//                         <div className="text-gray-600">
//                           <span className="text-gray-500">State:</span> {farmerData.state}
//                         </div>
//                         <div className="pt-2 border-t">
//                           <span className="text-gray-500">{t("totalAnimals")}:</span>{" "}
//                           <span className="font-semibold text-green-700">{farmerData.totalAnimals}</span>
//                         </div>
//                       </>
//                     )}
//                   </div>
//                   <DropdownMenuSeparator />
//                   <DropdownMenuItem onClick={onLogout} className="text-red-600 cursor-pointer">
//                     <LogOut className="mr-2 h-4 w-4" />
//                     {t("logout")}
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             ) : (
//               <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
//                 { {t("login")} }
//               </Button>
//             )}

//             {/* Mobile Menu Toggle */}
//             <Button
//               variant="outline"
//               size="sm"
//               className="lg:hidden bg-transparent"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
//             </Button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {mobileMenuOpen && (
//           <nav className="lg:hidden mt-4 pb-4 border-t pt-4 space-y-2">
//             <Link href="/" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
//               {t("home")}
//             </Link>
//             <Link href="#about" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
//               {t("about")}
//             </Link>
//             <Link
//               href="#mission"
//               className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded"
//             >
//               {t("mission")}
//             </Link>
//             <Link href="#impact" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
//               {t("impact")}
//             </Link>
//             <Link href="#help" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
//               {t("help")}
//             </Link>
//           </nav>
//         )}
//       </div>
//     </header>
//   )
// }


"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Shield, LogOut, Globe, Menu, X } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { useState } from "react"
import { LoginForm } from "@/components/login-form" 

interface NavbarProps {
  isLoggedIn: boolean
  onLogout?: () => void
  farmerName?: string
  farmerData?: {
    mobile: string
    village: string
    district: string
    state: string
    totalAnimals: number
  }
}

export function Navbar({ isLoggedIn, onLogout, farmerName = "Farmer", farmerData }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const languageDisplay: Record<string, string> = {
    en: "English",
    hi: "हिंदी",
    te: "తెలుగు",
    ta: "தமிழ்",
  }

  const languages = [
    { code: "en", label: t("english") },
    { code: "hi", label: t("hindi") },
    { code: "te", label: t("telugu") },
    { code: "ta", label: t("tamil") },
  ]

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      {/* Top Government Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-800 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline">{t("govt")}</span>
            <span className="sm:inline hidden">|</span>
            <span>{t("dept")}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline">{t("tollFree")}:</span>
            <span className="font-semibold">1800-XXX-XXXX</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and App Name */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            {/* <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-green-600 rounded-lg flex items-center justify-center text-white">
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
              <h1 className="text-lg font-bold text-gray-900 leading-tight">NLHMS</h1>
              <p className="text-xs text-gray-600">{t("systemNameHindi")}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
              {t("home")}
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
              {t("about")}
            </Link>
            <Link href="/mission" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
              {t("mission")}
            </Link>
            <Link href="/impact" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
              {t("impact")}
            </Link>
            <Link href="/help" className="text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors">
              {t("help")}
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 hidden sm:flex bg-transparent">
                  <Globe className="h-4 w-4" />
                  <span className="text-xs">{languageDisplay[language]}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{t("selectLanguage")}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {languages.map((lang) => (
                  <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code as "en" | "hi" | "te" | "ta")}>
                    {lang.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Farmer Profile or Login */}
            {isLoggedIn && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white text-xs font-semibold">
                      {farmerName.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline text-sm">{farmerName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>Farmer Profile</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="px-2 py-3 space-y-2 text-sm">
                    <div className="font-semibold text-base">{farmerName}</div>
                    {farmerData && (
                      <>
                        <div className="text-gray-600">
                          <span className="text-gray-500">Mobile:</span> {farmerData.mobile}
                        </div>
                        <div className="text-gray-600">
                          <span className="text-gray-500">Location:</span> {farmerData.village}, {farmerData.district}
                        </div>
                        <div className="text-gray-600">
                          <span className="text-gray-500">State:</span> {farmerData.state}
                        </div>
                        <div className="pt-2 border-t">
                          <span className="text-gray-500">{t("totalAnimals")}:</span>{" "}
                          <span className="font-semibold text-green-700">{farmerData.totalAnimals}</span>
                        </div>
                      </>
                    )}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} className="text-red-600 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    {t("logout")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden bg-transparent"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4 space-y-2">
            <Link href="/" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
              {t("home")}
            </Link>
            <Link href="#about" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
              {t("about")}
            </Link>
            <Link
              href="#mission"
              className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded"
            >
              {t("mission")}
            </Link>
            <Link href="#impact" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
              {t("impact")}
            </Link>
            <Link href="#help" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded">
              {t("help")}
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
