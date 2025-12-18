"use client"

import { use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Sprout,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Calendar,
  Syringe,
  FileText,
  Activity,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Mock animal data generator
function getAnimalData(rfid: string) {
  const isAtRisk = rfid.endsWith("1")
  const isCritical = rfid.endsWith("7")

  return {
    rfid,
    name: `Animal ${rfid.slice(-4)}`,
    photo: `/placeholder.svg?height=300&width=300&query=Holstein+cow+portrait`,
    type: "Cattle",
    breed: "Holstein",
    age: "3 years 2 months",
    gender: "Female",
    weight: "450 kg",
    healthStatus: isCritical ? "Critical" : isAtRisk ? "At Risk" : "Healthy",
    lastChecked: "15 Dec 2024",
    nextCheckup: "15 Jan 2025",
    temperature: isCritical ? "103.5°F" : isAtRisk ? "102.8°F" : "101.5°F",
    vaccinations: [
      { name: "FMD Vaccine", date: "10 Oct 2024", nextDue: "10 Apr 2025", status: "Complete" },
      { name: "Brucellosis", date: "15 Sep 2024", nextDue: "15 Sep 2025", status: "Complete" },
      { name: "Black Quarter", date: "20 Aug 2024", nextDue: "20 Aug 2025", status: "Complete" },
      { name: "Anthrax", date: "5 Jul 2024", nextDue: "5 Jul 2025", status: "Due Soon" },
    ],
    observations: [
      {
        date: "15 Dec 2024",
        observation: isCritical
          ? "High fever, reduced appetite, lethargy observed. Immediate veterinary consultation recommended."
          : isAtRisk
            ? "Slight temperature elevation. Monitoring required for next 48 hours."
            : "Animal in good health. No abnormalities detected.",
        recordedBy: "Dr. Sharma (Veterinary Officer)",
        severity: isCritical ? "high" : isAtRisk ? "medium" : "low",
      },
      {
        date: "1 Dec 2024",
        observation: "Routine checkup completed. Vaccinations up to date. Good body condition.",
        recordedBy: "Dr. Patel (Field Veterinarian)",
        severity: "low",
      },
      {
        date: "15 Nov 2024",
        observation: "Deworming treatment administered. Animal responding well to treatment.",
        recordedBy: "Dr. Kumar (Assistant Vet)",
        severity: "low",
      },
    ],
  }
}

export default function AnimalProfilePage({ params }: { params: Promise<{ rfid: string }> }) {
  const resolvedParams = use(params)
  const animal = getAnimalData(resolvedParams.rfid)

  const statusConfig = {
    Healthy: {
      color: "bg-secondary text-secondary-foreground",
      icon: CheckCircle2,
      borderColor: "border-secondary",
      bgColor: "bg-secondary/10",
    },
    "At Risk": {
      color: "bg-chart-4 text-white",
      icon: AlertTriangle,
      borderColor: "border-chart-4",
      bgColor: "bg-chart-4/10",
    },
    Critical: {
      color: "bg-destructive text-destructive-foreground",
      icon: AlertCircle,
      borderColor: "border-destructive",
      bgColor: "bg-destructive/10",
    },
  }

  const config = statusConfig[animal.healthStatus as keyof typeof statusConfig]
  const StatusIcon = config.icon

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Government Header */}
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary-foreground text-primary p-2 rounded">
              <Sprout className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">National Livestock Health Monitoring System</h1>
              <p className="text-xs opacity-90">Government of India | Department of Animal Husbandry & Dairying</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        {/* Page Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-1">Animal Health Record</h2>
          <p className="text-muted-foreground">Complete health profile and medical history</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Animal Info & Photo */}
          <div className="lg:col-span-1 space-y-6">
            {/* Animal Photo Card */}
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <div className="aspect-square relative rounded-lg overflow-hidden mb-4 bg-muted">
                  <Image
                    src={animal.photo || "/placeholder.svg"}
                    alt={`${animal.type} - ${animal.breed}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">RFID Tag Number</p>
                    <p className="font-mono font-semibold text-lg">{animal.rfid}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-medium">{animal.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Breed</p>
                      <p className="font-medium">{animal.breed}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium">{animal.gender}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-medium">{animal.age}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="font-medium">{animal.weight}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Health Status Card */}
            <Card className={`shadow-sm border-2 ${config.borderColor} ${config.bgColor}`}>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <StatusIcon
                    className={`h-10 w-10 ${animal.healthStatus === "Healthy" ? "text-secondary" : animal.healthStatus === "At Risk" ? "text-chart-4" : "text-destructive"}`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">Health Status</p>
                    <p
                      className={`text-2xl font-bold ${animal.healthStatus === "Healthy" ? "text-secondary" : animal.healthStatus === "At Risk" ? "text-chart-4" : "text-destructive"}`}
                    >
                      {animal.healthStatus}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Temperature</span>
                    <span className="text-sm font-medium">{animal.temperature}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Last Checked</span>
                    <span className="text-sm font-medium">{animal.lastChecked}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Next Checkup</span>
                    <span className="text-sm font-medium">{animal.nextCheckup}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Medical Records */}
          <div className="lg:col-span-2 space-y-6">
            {/* Vaccination History */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Syringe className="h-5 w-5 text-primary" />
                  Vaccination History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {animal.vaccinations.map((vaccine, index) => (
                    <div key={index} className="flex items-start justify-between p-4 bg-muted rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{vaccine.name}</h4>
                          <Badge variant={vaccine.status === "Complete" ? "secondary" : "default"}>
                            {vaccine.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground">Administered</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {vaccine.date}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Next Due</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {vaccine.nextDue}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Health Observations */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Recent Health Observations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {animal.observations.map((obs, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border-l-4 ${
                        obs.severity === "high"
                          ? "bg-destructive/10 border-destructive"
                          : obs.severity === "medium"
                            ? "bg-chart-4/10 border-chart-4"
                            : "bg-secondary/10 border-secondary"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Activity
                            className={`h-4 w-4 ${
                              obs.severity === "high"
                                ? "text-destructive"
                                : obs.severity === "medium"
                                  ? "text-chart-4"
                                  : "text-secondary"
                            }`}
                          />
                          <p className="font-semibold text-sm">{obs.date}</p>
                        </div>
                        {obs.severity === "high" && (
                          <Badge variant="destructive" className="text-xs">
                            Urgent
                          </Badge>
                        )}
                        {obs.severity === "medium" && <Badge className="text-xs bg-chart-4">Attention Required</Badge>}
                      </div>
                      <p className="text-sm mb-2">{obs.observation}</p>
                      <p className="text-xs text-muted-foreground">Recorded by: {obs.recordedBy}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card className="shadow-sm bg-muted/50">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">Need Help?</h4>
                <div className="space-y-3 text-sm">
                  <p>
                    For veterinary assistance or emergency care, contact your nearest veterinary officer or call the
                    national helpline.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="default">Schedule Checkup</Button>
                    <Button variant="outline">Contact Veterinarian</Button>
                    <Button variant="outline">Update Health Record</Button>
                  </div>
                  <p className="pt-2 border-t">
                    <strong>24x7 Helpline:</strong> 1800-XXX-XXXX (Toll-free)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-4 border-t mt-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Government of India. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
