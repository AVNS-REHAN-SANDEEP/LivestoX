"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  UserCog,
  TrendingUp,
  MapPin,
  AlertTriangle,
  Users,
  Activity,
  LogOut,
  Shield,
  DollarSign,
  Truck,
  FileText,
  BarChart3,
} from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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

interface AdminDashboardProps {
  onLogout: () => void
  adminData: {
    name: string
    mobile: string
  }
}

export function AdminDashboard({ onLogout, adminData }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "areas" | "outbreaks" | "resources" | "reports">("overview")

  // Area-wise animal statistics
  const areaData = [
    { area: "Chowdavaram", total: 1250, healthy: 1180, atRisk: 50, critical: 20, support: "High" },
    { area: "Pedakakani", total: 980, healthy: 920, atRisk: 45, critical: 15, support: "Medium" },
    { area: "Tadepalle", total: 1450, healthy: 1320, atRisk: 90, critical: 40, support: "High" },
    { area: "Mangalagiri", total: 1100, healthy: 1040, atRisk: 48, critical: 12, support: "Medium" },
    { area: "Tenali", total: 850, healthy: 780, atRisk: 55, critical: 15, support: "Low" },
  ]

  // Disease outbreak data
  const outbreakData = [
    {
      id: 1,
      area: "Tadepalle",
      disease: "Foot & Mouth Disease",
      affected: 40,
      severity: "High",
      status: "Active",
      reportedDate: "2024-12-15",
    },
    {
      id: 2,
      area: "Chowdavaram",
      disease: "Mastitis",
      affected: 20,
      severity: "Medium",
      status: "Under Control",
      reportedDate: "2024-12-12",
    },
    {
      id: 3,
      area: "Tenali",
      disease: "Bloat",
      affected: 15,
      severity: "Low",
      status: "Resolved",
      reportedDate: "2024-12-10",
    },
  ]

  // Monthly trend data
  const monthlyTrend = [
    { month: "Jul", registered: 450, treated: 320, vaccinated: 380 },
    { month: "Aug", registered: 520, treated: 380, vaccinated: 420 },
    { month: "Sep", registered: 480, treated: 350, vaccinated: 450 },
    { month: "Oct", registered: 610, treated: 440, vaccinated: 520 },
    { month: "Nov", registered: 580, treated: 420, vaccinated: 490 },
    { month: "Dec", registered: 650, treated: 480, vaccinated: 560 },
  ]

  // Resource allocation
  const resourceData = [
    { resource: "Veterinarians", allocated: 15, required: 20, utilization: 85 },
    { resource: "Vaccine Stock", allocated: 5000, required: 6000, utilization: 70 },
    { resource: "Medical Supplies", allocated: 3500, required: 4000, utilization: 78 },
    { resource: "Mobile Units", allocated: 8, required: 12, utilization: 90 },
  ]

  // Area comparison chart data
  const areaChartData = areaData.map((area) => ({
    name: area.area,
    Healthy: area.healthy,
    "At Risk": area.atRisk,
    Critical: area.critical,
  }))

  const COLORS = ["#10b981", "#f59e0b", "#ef4444"]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white">
              <UserCog className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Admin Control Panel</h1>
              <p className="text-sm text-gray-600">Guntur District - {adminData.name}</p>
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
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </Button>
            <Button
              variant={activeTab === "areas" ? "default" : "ghost"}
              onClick={() => setActiveTab("areas")}
              className="rounded-b-none"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Area Statistics
            </Button>
            <Button
              variant={activeTab === "outbreaks" ? "default" : "ghost"}
              onClick={() => setActiveTab("outbreaks")}
              className="rounded-b-none"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Disease Outbreaks
            </Button>
            <Button
              variant={activeTab === "resources" ? "default" : "ghost"}
              onClick={() => setActiveTab("resources")}
              className="rounded-b-none"
            >
              <Truck className="h-4 w-4 mr-2" />
              Resources
            </Button>
            <Button
              variant={activeTab === "reports" ? "default" : "ghost"}
              onClick={() => setActiveTab("reports")}
              className="rounded-b-none"
            >
              <FileText className="h-4 w-4 mr-2" />
              Reports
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
                      <p className="text-sm text-gray-600">Total Animals</p>
                      <p className="text-3xl font-bold text-gray-900">5,630</p>
                      <p className="text-xs text-green-600 mt-1">↑ 8.2% this month</p>
                    </div>
                    <Activity className="h-12 w-12 text-blue-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Outbreaks</p>
                      <p className="text-3xl font-bold text-red-600">2</p>
                      <p className="text-xs text-red-600 mt-1">Requires attention</p>
                    </div>
                    <AlertTriangle className="h-12 w-12 text-red-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Veterinarians</p>
                      <p className="text-3xl font-bold text-gray-900">15</p>
                      <p className="text-xs text-orange-600 mt-1">5 more needed</p>
                    </div>
                    <Users className="h-12 w-12 text-green-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Monthly Budget</p>
                      <p className="text-3xl font-bold text-gray-900">₹8.5L</p>
                      <p className="text-xs text-blue-600 mt-1">78% utilized</p>
                    </div>
                    <DollarSign className="h-12 w-12 text-purple-600 opacity-20" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Registration & Treatment Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="registered" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="treated" stroke="#ef4444" strokeWidth={2} />
                      <Line type="monotone" dataKey="vaccinated" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Area-wise Animal Health Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={areaChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="Healthy" fill="#10b981" />
                      <Bar dataKey="At Risk" fill="#f59e0b" />
                      <Bar dataKey="Critical" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Critical Areas Alert */}
            <Card className="border-l-4 border-l-red-600">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Critical Areas Requiring Immediate Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-red-900">Tadepalle - High Critical Cases</p>
                        <p className="text-sm text-red-700 mt-1">40 animals in critical condition due to FMD outbreak</p>
                      </div>
                      <Badge className="bg-red-600 text-white">High Priority</Badge>
                    </div>
                    <Button className="mt-3 bg-red-600 hover:bg-red-700" size="sm">
                      Deploy Emergency Team
                    </Button>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-orange-900">Tenali - Low Resource Availability</p>
                        <p className="text-sm text-orange-700 mt-1">Veterinary support below required levels</p>
                      </div>
                      <Badge className="bg-orange-600 text-white">Medium Priority</Badge>
                    </div>
                    <Button className="mt-3 bg-orange-600 hover:bg-orange-700" size="sm">
                      Allocate Resources
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "areas" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Area-wise Detailed Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {areaData.map((area) => (
                    <Card key={area.area} className="border-l-4 border-l-blue-600">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold flex items-center gap-2">
                              <MapPin className="h-5 w-5 text-blue-600" />
                              {area.area}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">Total Animals: {area.total}</p>
                          </div>
                          <Badge
                            className={
                              area.support === "High"
                                ? "bg-green-100 text-green-800"
                                : area.support === "Medium"
                                  ? "bg-orange-100 text-orange-800"
                                  : "bg-red-100 text-red-800"
                            }
                          >
                            {area.support} Support
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="p-3 bg-green-50 rounded-lg">
                            <p className="text-sm text-green-700">Healthy</p>
                            <p className="text-2xl font-bold text-green-900">{area.healthy}</p>
                            <p className="text-xs text-green-600">{((area.healthy / area.total) * 100).toFixed(1)}%</p>
                          </div>
                          <div className="p-3 bg-orange-50 rounded-lg">
                            <p className="text-sm text-orange-700">At Risk</p>
                            <p className="text-2xl font-bold text-orange-900">{area.atRisk}</p>
                            <p className="text-xs text-orange-600">{((area.atRisk / area.total) * 100).toFixed(1)}%</p>
                          </div>
                          <div className="p-3 bg-red-50 rounded-lg">
                            <p className="text-sm text-red-700">Critical</p>
                            <p className="text-2xl font-bold text-red-900">{area.critical}</p>
                            <p className="text-xs text-red-600">{((area.critical / area.total) * 100).toFixed(1)}%</p>
                          </div>
                        </div>

                        <div className="mt-4 flex gap-2">
                          <Button size="sm" variant="outline">
                            <FileText className="h-4 w-4 mr-2" />
                            View Detailed Report
                          </Button>
                          <Button size="sm" variant="outline">
                            <Truck className="h-4 w-4 mr-2" />
                            Manage Resources
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "outbreaks" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Disease Outbreaks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {outbreakData.map((outbreak) => (
                    <Card
                      key={outbreak.id}
                      className={`border-l-4 ${
                        outbreak.severity === "High"
                          ? "border-l-red-600"
                          : outbreak.severity === "Medium"
                            ? "border-l-orange-600"
                            : "border-l-yellow-600"
                      }`}
                    >
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-bold">{outbreak.disease}</h3>
                            <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                              <MapPin className="h-4 w-4" />
                              {outbreak.area}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Reported: {outbreak.reportedDate}</p>
                          </div>
                          <div className="text-right space-y-2">
                            <Badge
                              className={
                                outbreak.severity === "High"
                                  ? "bg-red-100 text-red-800"
                                  : outbreak.severity === "Medium"
                                    ? "bg-orange-100 text-orange-800"
                                    : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {outbreak.severity} Severity
                            </Badge>
                            <Badge
                              className={
                                outbreak.status === "Active"
                                  ? "bg-red-600 text-white"
                                  : outbreak.status === "Under Control"
                                    ? "bg-orange-600 text-white"
                                    : "bg-green-600 text-white"
                              }
                            >
                              {outbreak.status}
                            </Badge>
                          </div>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-lg mb-4">
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">Affected Animals:</span>{" "}
                            <span className="text-2xl font-bold text-red-600">{outbreak.affected}</span>
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm">
                            <Shield className="h-4 w-4 mr-2" />
                            Deploy Response Team
                          </Button>
                          <Button size="sm" variant="outline">
                            <FileText className="h-4 w-4 mr-2" />
                            View Containment Plan
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resource Allocation & Utilization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resourceData.map((resource) => (
                    <div key={resource.resource} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-lg">{resource.resource}</h4>
                          <p className="text-sm text-gray-600">
                            Allocated: <span className="font-semibold">{resource.allocated}</span> | Required:{" "}
                            <span className="font-semibold">{resource.required}</span>
                          </p>
                        </div>
                        <Badge
                          className={
                            resource.utilization >= 80
                              ? "bg-red-100 text-red-800"
                              : resource.utilization >= 60
                                ? "bg-orange-100 text-orange-800"
                                : "bg-green-100 text-green-800"
                          }
                        >
                          {resource.utilization}% Utilized
                        </Badge>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                        <div
                          className={`h-3 rounded-full ${
                            resource.utilization >= 80
                              ? "bg-red-600"
                              : resource.utilization >= 60
                                ? "bg-orange-600"
                                : "bg-green-600"
                          }`}
                          style={{ width: `${(resource.allocated / resource.required) * 100}%` }}
                        />
                      </div>

                      {resource.allocated < resource.required && (
                        <Button size="sm" variant="outline">
                          <Truck className="h-4 w-4 mr-2" />
                          Request Additional {resource.resource}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Generate Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button className="h-24 flex flex-col gap-2">
                    <FileText className="h-6 w-6" />
                    <span>Monthly Summary Report</span>
                  </Button>
                  <Button className="h-24 flex flex-col gap-2">
                    <BarChart3 className="h-6 w-6" />
                    <span>Area-wise Statistics</span>
                  </Button>
                  <Button className="h-24 flex flex-col gap-2">
                    <AlertTriangle className="h-6 w-6" />
                    <span>Disease Outbreak Report</span>
                  </Button>
                  <Button className="h-24 flex flex-col gap-2">
                    <Truck className="h-6 w-6" />
                    <span>Resource Utilization Report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}