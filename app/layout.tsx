import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"

import footer from "@/components/footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "National Livestock Health Monitoring System",
  description: "Government of India - Department of Animal Husbandry",
  // generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/IMG-20251219-WA0005.jpg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/IMG-20251219-WA0005.jpg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/IMG-20251219-WA0005.jpg",
        type: "image/svg+xml",
      },
    ],
    apple: "/IMG-20251219-WA0005.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
