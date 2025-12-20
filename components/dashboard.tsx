"use client"

// import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Heart,
  AlertTriangle,
  AlertCircle,
  Plus,
  Scan,
  ChevronRight,
  MessageCircle,
  CheckCircle,
  FileText,
  Bell,
  TrendingUp,
  Activity,
} from "lucide-react"
import { ScanRfidDialog } from "@/components/scan-rfid-dialog"
import { VetAssistant } from "@/components/vet-assistant"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnimalDetailsDialog } from "@/components/animal-details-dialog"
import Link from "next/link"
import type { FarmerData } from "@/lib/auth"
import { useLanguage } from "@/lib/language-context"

import { animalStore } from "@/lib/animal"
import { auth } from "@/lib/auth"

import { useEffect, useState } from "react"





interface DashboardProps {
  onLogout: () => void
  farmerData: FarmerData
}
export function Dashboard({ onLogout, farmerData }: DashboardProps) {

  // const farmerData = auth.getFarmerData()
  const [animals, setAnimals] = useState([])
  const { t } = useLanguage()
  const [showScanDialog, setShowScanDialog] = useState(false)
  const [showVetAssistant, setShowVetAssistant] = useState(false)
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null)

  const stats = {
    total: 47,
    healthy: 42,
    atRisk: 4,
    critical: 1,
  }

  const recentActivity = [
    {
      id: 1,
      message: "RFID scanned for Cow #A102 - Healthy",
      time: "2 hours ago",
      type: "success",
    },
    {
      id: 2,
      message: "Health alert raised in nearby district",
      time: "5 hours ago",
      type: "warning",
    },
    {
      id: 3,
      message: "Veterinary visit logged for Buffalo #B205",
      time: "1 day ago",
      type: "info",
    },
    {
      id: 4,
      message: "Vaccination reminder: 3 animals due this week",
      time: "1 day ago",
      type: "info",
    },
  ]

  const animalList = [
    {
      rfid: "IND001A102",
      name: "Ganga",
      type: "Cow",
      breed: "Gir",
      age: "4 years",
      gender: "Female",
      lastScan: "2 hours ago",
      lastVisit: "15 Jan 2025",
      registeredDate: "10 Jan 2023",
      status: "Healthy" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "450 kg",
      photo: "/indian-gir-cow.jpg",
    },
    {
      rfid: "IND001B205",
      name: "Lakshmi",
      type: "Buffalo",
      breed: "Murrah",
      age: "6 years",
      gender: "Female",
      lastScan: "1 day ago",
      lastVisit: "12 Jan 2025",
      registeredDate: "05 Mar 2022",
      status: "Healthy" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "650 kg",
      photo: "/murrah-buffalo.jpg",
    },
    {
      rfid: "IND001C431",
      name: "Nandi",
      type: "Goat",
      breed: "Sirohi",
      age: "2 years",
      gender: "Male",
      lastScan: "3 days ago",
      lastVisit: "08 Jan 2025",
      registeredDate: "20 Jun 2023",
      status: "At Risk" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "45 kg",
      photo: "/sirohi-goat.jpg",
    },
    {
      rfid: "IND001D891",
      name: "Shiva",
      type: "Cow",
      breed: "Sahiwal",
      age: "5 years",
      gender: "Male",
      lastScan: "5 days ago",
      lastVisit: "05 Jan 2025",
      registeredDate: "15 Feb 2022",
      status: "Healthy" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "520 kg",
      photo: "/sahiwal-cow.jpg",
    },
    {
      rfid: "IND001E312",
      name: "Radha",
      type: "Cow",
      breed: "Jersey",
      age: "3 years",
      gender: "Female",
      lastScan: "1 week ago",
      lastVisit: "02 Jan 2025",
      registeredDate: "12 Apr 2023",
      status: "Healthy" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "420 kg",
      photo: "/jersey-cow.jpg",
    },
    {
      rfid: "IND001F567",
      name: "Kali",
      type: "Buffalo",
      breed: "Jaffarabadi",
      age: "7 years",
      gender: "Female",
      lastScan: "2 days ago",
      lastVisit: "10 Jan 2025",
      registeredDate: "08 Nov 2021",
      status: "Healthy" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "720 kg",
      photo: "/jaffarabadi-buffalo.jpg",
    },
    {
      rfid: "IND001G123",
      name: "Gopal",
      type: "Goat",
      breed: "Beetal",
      age: "1.5 years",
      gender: "Male",
      lastScan: "4 days ago",
      lastVisit: "06 Jan 2025",
      registeredDate: "22 Aug 2023",
      status: "Healthy" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "38 kg",
      photo: "/Beetal-Goat-Information-Guide3-1024x683.jpg",
    },
    {
      rfid: "IND001H789",
      name: "Durga",
      type: "Cow",
      breed: "Red Sindhi",
      age: "4.5 years",
      gender: "Female",
      lastScan: "6 days ago",
      lastVisit: "01 Jan 2025",
      registeredDate: "18 Jan 2022",
      status: "At Risk" as const,
      owner: farmerData.name,
      ownerPhone: farmerData.mobile,
      location: `${farmerData.village}, ${farmerData.district}`,
      weight: "380 kg",
      photo: "/red-sindhi-cow.jpg",
    },
  ]

  const getAnimalDetails = (rfid: string) => {
    const animal = animalList.find((a) => a.rfid === rfid)
    if (!animal) return null

    return {
      animal,
      vaccinations: [
        {
          id: 1,
          name: "Foot and Mouth Disease (FMD)",
          date: "10 Dec 2024",
          nextDue: "10 Jun 2025",
          status: "Completed" as const,
        },
        {
          id: 2,
          name: "Brucellosis",
          date: "15 Nov 2024",
          nextDue: "15 Nov 2025",
          status: "Completed" as const,
        },
        {
          id: 3,
          name: "Black Quarter (BQ)",
          date: "20 Oct 2024",
          nextDue: "20 Jan 2025",
          status: "Due" as const,
        },
        {
          id: 4,
          name: "Hemorrhagic Septicemia (HS)",
          date: "05 Sep 2024",
          nextDue: "05 Mar 2025",
          status: "Completed" as const,
        },
      ],
      healthHistory: [
        {
          id: 1,
          date: "15 Jan 2025",
          type: "Routine Checkup",
          description:
            "General health checkup performed. Animal shows good body condition, normal temperature (38.5°C), and healthy appetite. No signs of distress.",
          veterinarian: "Dr. Suresh Kumar",
          severity: "Normal" as const,
        },
        {
          id: 2,
          date: "05 Jan 2025",
          type: "Digestive Issue",
          description:
            "Mild bloating observed. Prescribed digestive enzymes and restricted grain intake for 3 days. Animal recovered well.",
          veterinarian: "Dr. Priya Sharma",
          severity: "Moderate" as const,
        },
        {
          id: 3,
          date: "20 Dec 2024",
          type: "Vaccination",
          description:
            "FMD booster vaccination administered. No adverse reactions observed. Animal monitored for 24 hours.",
          veterinarian: "Dr. Rajesh Patel",
          severity: "Normal" as const,
        },
        {
          id: 4,
          date: "10 Dec 2024",
          type: "Skin Examination",
          description:
            "Minor skin irritation on left flank. Applied topical antiseptic cream. Advised to keep area clean and dry.",
          veterinarian: "Dr. Suresh Kumar",
          severity: "Moderate" as const,
        },
      ],
    }
  }

  const selectedAnimalDetails = selectedAnimal ? getAnimalDetails(selectedAnimal) : null

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar
        isLoggedIn={true}
        onLogout={onLogout}
        farmerName={farmerData.name}
        farmerData={{
          mobile: farmerData.mobile,
          village: farmerData.village,
          district: farmerData.district,
          state: farmerData.state,
          totalAnimals: farmerData.totalAnimals,
        }}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            {t("welcome")}, {farmerData.name}
          </h2>
          <p className="text-muted-foreground">Monitor and manage your livestock health with ease</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{t("totalAnimals")}</CardTitle>
              <Users className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">Registered in system</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-600 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{t("healthy")}</CardTitle>
              <Heart className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.healthy}</div>
              <p className="text-xs text-gray-500 mt-1">Requires attention</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{t("atRisk")}</CardTitle>
              <AlertTriangle className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-500">{stats.atRisk}</div>
              <p className="text-xs text-gray-500 mt-1">Immediate care needed</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-600 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{t("critical")}</CardTitle>
              <AlertCircle className="h-5 w-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.critical}</div>
              <p className="text-xs text-gray-500 mt-1">Immediate care needed</p>
            </CardContent>
          </Card>
        </div>

        {/* How to Use This System - Step by Step Guide */}
        <Card className="mb-8 border-t-4 border-t-primary shadow-sm gov-card">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              How to Use This System - Step by Step Guide
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex gap-3 p-4 bg-primary-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Register Your Animals</h4>
                  <p className="text-sm text-muted-foreground">
                    Add each animal with RFID tag, photo, and basic details
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-green-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Scan RFID During Checkup</h4>
                  <p className="text-sm text-muted-foreground">
                    Use the scan button to check animal health status instantly
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-orange-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Update Symptoms if Any</h4>
                  <p className="text-sm text-muted-foreground">Report any unusual behavior or symptoms immediately</p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-purple-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Get Early Disease Alerts</h4>
                  <p className="text-sm text-muted-foreground">Receive notifications about potential health risks</p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-teal-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  5
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Share Data with Veterinarians</h4>
                  <p className="text-sm text-muted-foreground">
                    Enable vets to access your animal health records remotely
                  </p>
                </div>
              </div>

              <div className="flex gap-3 p-4 bg-pink-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Ask Vet Assistant</h4>
                  <p className="text-sm text-muted-foreground">
                    Get instant answers to your livestock health questions
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link href="/register-animal">
            <Card className="shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full border-l-4 border-l-primary gov-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                      <Plus className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">{t("registerAnimal")}</h3>
                      <p className="text-sm text-muted-foreground">Add animal to the system</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card
            className="shadow-sm hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-secondary gov-card"
            onClick={() => setShowScanDialog(true)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-secondary text-secondary-foreground p-3 rounded-lg">
                    <Scan className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{t("scanRfid")}</h3>
                    <p className="text-sm text-muted-foreground">Check animal health status</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card
            className="shadow-sm hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-purple-600 gov-card"
            onClick={() => setShowVetAssistant(!showVetAssistant)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-600 text-white p-3 rounded-lg">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{t("askVet")}</h3>
                    <p className="text-sm text-gray-600">Get health guidance</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Vet Assistant */}
        {showVetAssistant && (
          <div className="mb-8">
            <VetAssistant />
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card className="shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Recent Activity Feed
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                          activity.type === "success"
                            ? "bg-green-500"
                            : activity.type === "warning"
                              ? "bg-orange-500"
                              : "bg-blue-500"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t">
                <Button variant="link" className="text-blue-600 w-full">
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                System Alerts & Reminders
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-900">System Health: Excellent</h4>
                      <p className="text-sm text-green-700 mt-1">89% of your animals are in healthy condition</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-orange-900">Vaccination Due</h4>
                      <p className="text-sm text-orange-700 mt-1">3 animals need vaccination this week</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-900">Health Checkup Reminder</h4>
                      <p className="text-sm text-blue-700 mt-1">Schedule checkup for 4 animals this month</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Registered Animals */}
        <Card className="shadow-sm">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Your Registered Animals
              </CardTitle>
              <Button variant="link" className="text-blue-600">
                View All ({stats.total})
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2 gap-4 p-4">
              {animalList.map((animal) => (
                <Card
                  key={animal.rfid}
                  className="shadow-sm hover:shadow-md transition-shadow cursor-pointer border-l-4"
                  style={{
                    borderLeftColor:
                      animal.status === "Healthy" ? "#16a34a" : animal.status === "At Risk" ? "#ea580c" : "#dc2626",
                  }}
                  onClick={() => setSelectedAnimal(animal.rfid)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        {animal.photo ? (
                          <img
                            src={animal.photo || "/placeholder.svg"}
                            alt={animal.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Activity className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900 text-lg">{animal.name}</h4>
                            <p className="text-sm text-gray-600">{animal.rfid}</p>
                          </div>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              animal.status === "Healthy"
                                ? "bg-green-100 text-green-800"
                                : animal.status === "At Risk"
                                  ? "bg-orange-100 text-orange-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {animal.status}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>
                            <span className="font-medium">Type:</span> {animal.type} ({animal.breed})
                          </p>
                          <p>
                            <span className="font-medium">Age:</span> {animal.age} • {animal.gender}
                          </p>
                          <p>
                            <span className="font-medium">Last Scan:</span> {animal.lastScan}
                          </p>
                        </div>
                        <Button variant="link" className="text-blue-600 px-0 mt-2 h-auto">
                          View Full Details <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />

      <ScanRfidDialog open={showScanDialog} onOpenChange={setShowScanDialog} />

      {selectedAnimalDetails && (
        <AnimalDetailsDialog
          open={!!selectedAnimal}
          onOpenChange={(open) => !open && setSelectedAnimal(null)}
          animal={selectedAnimalDetails.animal}
          vaccinations={selectedAnimalDetails.vaccinations}
          healthHistory={selectedAnimalDetails.healthHistory}
        />
      )}
    </div>
  )
}
