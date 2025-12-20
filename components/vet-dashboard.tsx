"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Stethoscope,
  Calendar,
  TrendingUp,
  Users,
  Clock,
  Activity,
  CheckCircle,
  AlertCircle,
  LogOut,
  FileText,
  Syringe,
  Heart,
} from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface VetDashboardProps {
  onLogout: () => void
  vetData: {
    name: string
    mobile: string
  }
}

export function VetDashboard({ onLogout, vetData }: VetDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "appointments" | "treatments" | "profile">("overview")

  // Mock data for charts
  const monthlyTreatments = [
    { month: "Jan", treatments: 45, vaccinations: 30 },
    { month: "Feb", treatments: 52, vaccinations: 35 },
    { month: "Mar", treatments: 48, vaccinations: 40 },
    { month: "Apr", treatments: 61, vaccinations: 45 },
    { month: "May", treatments: 55, vaccinations: 38 },
    { month: "Jun", treatments: 67, vaccinations: 50 },
  ]

  const diseaseDistribution = [
    { name: "Foot & Mouth", value: 35, color: "#ef4444" },
    { name: "Mastitis", value: 25, color: "#f97316" },
    { name: "Bloat", value: 20, color: "#eab308" },
    { name: "Respiratory", value: 15, color: "#3b82f6" },
    { name: "Others", value: 5, color: "#8b5cf6" },
  ]

  const appointments = [
    {
      id: 1,
      time: "09:00 AM",
      farmer: "Ramesh Kumar",
      animal: "Cow - RF001",
      reason: "Vaccination",
      status: "Completed",
    },
    {
      id: 2,
      time: "10:30 AM",
      farmer: "Suresh Babu",
      animal: "Buffalo - RF045",
      reason: "Check-up",
      status: "Completed",
    },
    {
      id: 3,
      time: "02:00 PM",
      farmer: "Lakshmi Devi",
      animal: "Cow - RF012",
      reason: "Treatment",
      status: "Upcoming",
    },
    {
      id: 4,
      time: "03:30 PM",
      farmer: "Venkat Rao",
      animal: "Calf - RF089",
      reason: "Emergency",
      status: "Upcoming",
    },
  ]

  const recentTreatments = [
    {
      id: 1,
      date: "2024-12-18",
      farmer: "Ramesh Kumar",
      animal: "Cow - RF001",
      diagnosis: "Foot & Mouth Disease",
      treatment: "Antibiotic injection, Rest prescribed",
      followUp: "2024-12-25",
    },
    {
      id: 2,
      date: "2024-12-17",
      farmer: "Suresh Babu",
      animal: "Buffalo - RF045",
      diagnosis: "Mastitis",
      treatment: "Intramammary antibiotic, Milking technique advised",
      followUp: "2024-12-24",
    },
    {
      id: 3,
      date: "2024-12-16",
      farmer: "Krishna Reddy",
      animal: "Cow - RF023",
      diagnosis: "Bloat",
      treatment: "Stomach tube insertion, Diet change",
      followUp: "2024-12-20",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Veterinary Dashboard</h1>
              <p className="text-sm text-gray-600">{vetData.name}</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1">
            <Button
              variant={activeTab === "overview" ? "default" : "ghost"}
              onClick={() => setActiveTab("overview")}
              className="rounded-b-none"
            >
              <Activity className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button
              variant={activeTab === "appointments" ? "default" : "ghost"}
              onClick={() => setActiveTab("appointments")}
              className="rounded-b-none"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Appointments
            </Button>
            <Button
              variant={activeTab === "treatments" ? "default" : "ghost"}
              onClick={() => setActiveTab("treatments")}
              className="rounded-b-none"
            >
              <FileText className="h-4 w-4 mr-2" />
              Treatment History
            </Button>
            <Button
              variant={activeTab === "profile" ? "default" : "ghost"}
              onClick={() => setActiveTab("profile")}
              className="rounded-b-none"
            >
              <Users className="h-4 w-4 mr-2" />
              Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Treatments</p>
                      <p className="text-3xl font-bold text-gray-900">328</p>
                      <p className="text-xs text-green-600 mt-1">↑ 12% from last month</p>
                    </div>
                    <Heart className="h-12 w-12 text-blue-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">This Month</p>
                      <p className="text-3xl font-bold text-gray-900">67</p>
                      <p className="text-xs text-green-600 mt-1">↑ 8% increase</p>
                    </div>
                    <TrendingUp className="h-12 w-12 text-green-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Vaccinations</p>
                      <p className="text-3xl font-bold text-gray-900">238</p>
                      <p className="text-xs text-blue-600 mt-1">50 this month</p>
                    </div>
                    <Syringe className="h-12 w-12 text-purple-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Today's Appointments</p>
                      <p className="text-3xl font-bold text-gray-900">4</p>
                      <p className="text-xs text-orange-600 mt-1">2 completed</p>
                    </div>
                    <Calendar className="h-12 w-12 text-orange-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Treatment Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyTreatments}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="treatments" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="vaccinations" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Disease Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={diseaseDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {diseaseDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Today's Appointments Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <Clock className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                          <p className="text-sm font-semibold">{apt.time}</p>
                        </div>
                        <div>
                          <p className="font-semibold">{apt.farmer}</p>
                          <p className="text-sm text-gray-600">{apt.animal}</p>
                          <p className="text-xs text-gray-500">{apt.reason}</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          apt.status === "Completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-orange-100 text-orange-800"
                        }
                      >
                        {apt.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "appointments" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Appointments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-4">
                        <div className="text-center min-w-[80px]">
                          <Clock className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                          <p className="text-sm font-semibold">{apt.time}</p>
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-lg">{apt.farmer}</p>
                          <p className="text-sm text-gray-600">{apt.animal}</p>
                          <p className="text-xs text-gray-500 mt-1">Reason: {apt.reason}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          className={
                            apt.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : apt.status === "Upcoming"
                                ? "bg-orange-100 text-orange-800"
                                : "bg-red-100 text-red-800"
                          }
                        >
                          {apt.status === "Completed" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {apt.status === "Upcoming" && <Clock className="h-3 w-3 mr-1" />}
                          {apt.status}
                        </Badge>
                        {apt.status === "Upcoming" && (
                          <Button size="sm">Start Consultation</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "treatments" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Treatment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTreatments.map((treatment) => (
                    <Card key={treatment.id} className="border-l-4 border-l-blue-600">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-sm text-gray-600">{treatment.date}</p>
                            <p className="font-semibold text-lg">{treatment.farmer}</p>
                            <p className="text-sm text-gray-600">{treatment.animal}</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <FileText className="h-4 w-4 mr-2" />
                            View Full Report
                          </Button>
                        </div>
                        <div className="space-y-2">
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Diagnosis:</p>
                            <p className="text-sm text-gray-900">{treatment.diagnosis}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Treatment:</p>
                            <p className="text-sm text-gray-900">{treatment.treatment}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-3">
                            <AlertCircle className="h-4 w-4 text-orange-600" />
                            <p className="text-sm text-gray-600">
                              Follow-up scheduled: <span className="font-semibold">{treatment.followUp}</span>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Veterinary Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-semibold text-lg">{vetData.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">ID</p>
                      <p className="font-semibold">{vetData.mobile}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Specialization</p>
                      <p className="font-semibold">Large Animal Medicine</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">License Number</p>
                      <p className="font-semibold">VET/AP/2020/12345</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Contact</p>
                      <p className="font-semibold">+91 98765 43210</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold">dr.rajesh@apvet.gov.in</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">District Assigned</p>
                      <p className="font-semibold">Guntur</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Years of Experience</p>
                      <p className="font-semibold">8 Years</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Animals Treated</p>
                      <p className="font-semibold text-2xl text-blue-600">1,247</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <p className="font-semibold text-2xl text-green-600">96.5%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Qualifications & Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-semibold">Bachelor of Veterinary Science (BVSc)</p>
                      <p className="text-sm text-gray-600">NTR College of Veterinary Science - 2015</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-semibold">Certification in Bovine Health Management</p>
                      <p className="text-sm text-gray-600">ICAR - 2018</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-semibold">Advanced Training in Emergency Care</p>
                      <p className="text-sm text-gray-600">Veterinary Council of India - 2020</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}