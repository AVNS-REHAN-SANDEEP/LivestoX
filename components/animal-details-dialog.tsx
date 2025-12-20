// "use client"

// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import {
//   Calendar,
//   MapPin,
//   Activity,
//   Syringe,
//   FileText,
//   AlertCircle,
//   CheckCircle,
//   Clock,
//   User,
//   Phone,
// } from "lucide-react"
// import { useLanguage } from "@/lib/language-context"
// import Image from "next/image"

// interface AnimalDetailsDialogProps {
//   open: boolean
//   onOpenChange: (open: boolean) => void
//   animal: {
//     rfid: string
//     name: string
//     type: string
//     breed: string
//     age: string
//     gender: string
//     status: "Healthy" | "At Risk" | "Critical"
//     lastScan: string
//     lastVisit: string
//     registeredDate: string
//     owner: string
//     ownerPhone: string
//     location: string
//     weight: string
//     photo?: string
//   }
//   vaccinations: Array<{
//     id: number
//     name: string
//     date: string
//     nextDue: string
//     status: "Completed" | "Due" | "Overdue"
//   }>
//   healthHistory: Array<{
//     id: number
//     date: string
//     type: string
//     description: string
//     veterinarian: string
//     severity: "Normal" | "Moderate" | "Severe"
//   }>
// }

// export function AnimalDetailsDialog({
//   open,
//   onOpenChange,
//   animal,
//   vaccinations,
//   healthHistory,
// }: AnimalDetailsDialogProps) {
//   const { t } = useLanguage()

//   const statusColor = {
//     Healthy: "bg-green-100 text-green-800 border-green-300",
//     "At Risk": "bg-orange-100 text-orange-800 border-orange-300",
//     Critical: "bg-red-100 text-red-800 border-red-300",
//   }

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="text-2xl">Animal Health Profile</DialogTitle>
//         </DialogHeader>

//         <div className="space-y-6">
//           {/* Animal Photo and Basic Info */}
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="md:col-span-1">
//               <div className="aspect-square relative rounded-lg overflow-hidden border-2 border-gray-200">
//                 {animal.photo ? (
//                   <Image src={animal.photo || "/placeholder.svg"} alt={animal.name} fill className="object-cover" />
//                 ) : (
//                   <div className="w-full h-full bg-gray-100 flex items-center justify-center">
//                     <Activity className="h-20 w-20 text-gray-400" />
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="md:col-span-2 space-y-4">
//               <div>
//                 <div className="flex items-center justify-between mb-2">
//                   <h3 className="text-2xl font-bold text-gray-900">{animal.name}</h3>
//                   <Badge className={`${statusColor[animal.status]} border text-sm px-3 py-1`}>{animal.status}</Badge>
//                 </div>
//                 <p className="text-gray-600">RFID: {animal.rfid}</p>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <Card className="shadow-sm">
//                   <CardContent className="p-4">
//                     <p className="text-sm text-gray-600 mb-1">Type</p>
//                     <p className="font-semibold text-gray-900">{animal.type}</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="shadow-sm">
//                   <CardContent className="p-4">
//                     <p className="text-sm text-gray-600 mb-1">Breed</p>
//                     <p className="font-semibold text-gray-900">{animal.breed}</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="shadow-sm">
//                   <CardContent className="p-4">
//                     <p className="text-sm text-gray-600 mb-1">Age</p>
//                     <p className="font-semibold text-gray-900">{animal.age}</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="shadow-sm">
//                   <CardContent className="p-4">
//                     <p className="text-sm text-gray-600 mb-1">Gender</p>
//                     <p className="font-semibold text-gray-900">{animal.gender}</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="shadow-sm">
//                   <CardContent className="p-4">
//                     <p className="text-sm text-gray-600 mb-1">Weight</p>
//                     <p className="font-semibold text-gray-900">{animal.weight}</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="shadow-sm">
//                   <CardContent className="p-4">
//                     <p className="text-sm text-gray-600 mb-1">Location</p>
//                     <p className="font-semibold text-gray-900 flex items-center gap-1">
//                       <MapPin className="h-4 w-4" />
//                       {animal.location}
//                     </p>
//                   </CardContent>
//                 </Card>
//               </div>
//             </div>
//           </div>

//           {/* Key Dates */}
//           <Card className="shadow-sm border-l-4 border-l-blue-600">
//             <CardContent className="p-4">
//               <div className="grid md:grid-cols-3 gap-4">
//                 <div className="flex items-center gap-3">
//                   <Clock className="h-8 w-8 text-blue-600" />
//                   <div>
//                     <p className="text-sm text-gray-600">Last Scan</p>
//                     <p className="font-semibold text-gray-900">{animal.lastScan}</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <Calendar className="h-8 w-8 text-green-600" />
//                   <div>
//                     <p className="text-sm text-gray-600">Last Vet Visit</p>
//                     <p className="font-semibold text-gray-900">{animal.lastVisit}</p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <FileText className="h-8 w-8 text-purple-600" />
//                   <div>
//                     <p className="text-sm text-gray-600">Registered On</p>
//                     <p className="font-semibold text-gray-900">{animal.registeredDate}</p>
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Owner Information */}
//           <Card className="shadow-sm">
//             <CardContent className="p-4">
//               <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
//                 <User className="h-5 w-5 text-blue-600" />
//                 Owner Information
//               </h4>
//               <div className="grid md:grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm text-gray-600">Name</p>
//                   <p className="font-semibold text-gray-900">{animal.owner}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-gray-600">Contact</p>
//                   <p className="font-semibold text-gray-900 flex items-center gap-1">
//                     <Phone className="h-4 w-4" />
//                     {animal.ownerPhone}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Vaccination History */}
//           <Card className="shadow-sm">
//             <CardContent className="p-4">
//               <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
//                 <Syringe className="h-5 w-5 text-green-600" />
//                 Vaccination History
//               </h4>
//               <div className="space-y-3">
//                 {vaccinations.map((vac) => (
//                   <div key={vac.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
//                     <div className="flex-1">
//                       <p className="font-semibold text-gray-900">{vac.name}</p>
//                       <p className="text-sm text-gray-600">
//                         Given: {vac.date} | Next Due: {vac.nextDue}
//                       </p>
//                     </div>
//                     <Badge
//                       className={`${
//                         vac.status === "Completed"
//                           ? "bg-green-100 text-green-800"
//                           : vac.status === "Due"
//                             ? "bg-orange-100 text-orange-800"
//                             : "bg-red-100 text-red-800"
//                       }`}
//                     >
//                       {vac.status}
//                     </Badge>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Health History & Observations */}
//           <Card className="shadow-sm">
//             <CardContent className="p-4">
//               <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
//                 <Activity className="h-5 w-5 text-blue-600" />
//                 Recent Health History & Observations
//               </h4>
//               <div className="space-y-3">
//                 {healthHistory.map((record) => (
//                   <div key={record.id} className="p-4 border rounded-lg">
//                     <div className="flex items-start justify-between mb-2">
//                       <div className="flex items-center gap-2">
//                         {record.severity === "Normal" ? (
//                           <CheckCircle className="h-5 w-5 text-green-600" />
//                         ) : (
//                           <AlertCircle
//                             className={`h-5 w-5 ${record.severity === "Moderate" ? "text-orange-600" : "text-red-600"}`}
//                           />
//                         )}
//                         <div>
//                           <p className="font-semibold text-gray-900">{record.type}</p>
//                           <p className="text-xs text-gray-500">{record.date}</p>
//                         </div>
//                       </div>
//                       <Badge
//                         className={`${
//                           record.severity === "Normal"
//                             ? "bg-green-100 text-green-800"
//                             : record.severity === "Moderate"
//                               ? "bg-orange-100 text-orange-800"
//                               : "bg-red-100 text-red-800"
//                         }`}
//                       >
//                         {record.severity}
//                       </Badge>
//                     </div>
//                     <p className="text-sm text-gray-700 mb-2">{record.description}</p>
//                     <p className="text-xs text-gray-500">Veterinarian: {record.veterinarian}</p>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Action Buttons */}
//           <div className="flex gap-3">
//             <Button className="flex-1 bg-blue-600 hover:bg-blue-700">Update Health Record</Button>
//             <Button variant="outline" className="flex-1 bg-transparent">
//               Download Report
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   )
// } 


"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Calendar,
  MapPin,
  Activity,
  Syringe,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  User,
  Phone,
  Download,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

interface AnimalDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  animal: {
    rfid: string
    name: string
    type: string
    breed: string
    age: string
    gender: string
    status: "Healthy" | "At Risk" | "Critical"
    lastScan: string
    lastVisit: string
    registeredDate: string
    owner: string
    ownerPhone: string
    location: string
    weight: string
    photo?: string
  }
  vaccinations: Array<{
    id: number
    name: string
    date: string
    nextDue: string
    status: "Completed" | "Due" | "Overdue"
  }>
  healthHistory: Array<{
    id: number
    date: string
    type: string
    description: string
    veterinarian: string
    severity: "Normal" | "Moderate" | "Severe"
  }>
}

export function AnimalDetailsDialog({
  open,
  onOpenChange,
  animal,
  vaccinations,
  healthHistory,
}: AnimalDetailsDialogProps) {
  const { t } = useLanguage()

  const statusColor = {
    Healthy: "bg-green-100 text-green-800 border-green-300",
    "At Risk": "bg-orange-100 text-orange-800 border-orange-300",
    Critical: "bg-red-100 text-red-800 border-red-300",
  }

  const downloadReport = () => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    let yPos = 20

    // Header
    doc.setFillColor(37, 99, 235)
    doc.rect(0, 0, pageWidth, 35, "F")
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(22)
    doc.setFont(undefined, "bold")
    doc.text("Animal Health Report", pageWidth / 2, 15, { align: "center" })
    doc.setFontSize(10)
    doc.setFont(undefined, "normal")
    doc.text(
      `Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      pageWidth / 2,
      25,
      { align: "center" }
    )

    yPos = 45

    // Animal Name and RFID
    doc.setTextColor(30, 64, 175)
    doc.setFontSize(18)
    doc.setFont(undefined, "bold")
    doc.text(animal.name, 20, yPos)
    
    // Status Badge
    const statusColors: Record<string, [number, number, number]> = {
      Healthy: [220, 252, 231],
      "At Risk": [254, 215, 170],
      Critical: [254, 226, 226],
    }
    const statusTextColors: Record<string, [number, number, number]> = {
      Healthy: [22, 101, 52],
      "At Risk": [154, 52, 18],
      Critical: [153, 27, 27],
    }
    
    doc.setFillColor(...statusColors[animal.status])
    doc.roundedRect(pageWidth - 50, yPos - 6, 35, 10, 3, 3, "F")
    doc.setTextColor(...statusTextColors[animal.status])
    doc.setFontSize(9)
    doc.setFont(undefined, "bold")
    doc.text(animal.status, pageWidth - 32.5, yPos, { align: "center" })

    yPos += 5
    doc.setTextColor(100, 116, 139)
    doc.setFontSize(10)
    doc.setFont(undefined, "normal")
    doc.text(`RFID: ${animal.rfid}`, 20, yPos)

    yPos += 15

    // Basic Information Section
    doc.setTextColor(30, 64, 175)
    doc.setFontSize(14)
    doc.setFont(undefined, "bold")
    doc.text("Basic Information", 20, yPos)
    yPos += 2
    doc.setDrawColor(37, 99, 235)
    doc.setLineWidth(0.5)
    doc.line(20, yPos, 75, yPos)
    yPos += 8

    const basicInfo = [
      ["Type", animal.type, "Breed", animal.breed],
      ["Age", animal.age, "Gender", animal.gender],
      ["Weight", animal.weight, "Location", animal.location],
    ]

    doc.setTextColor(0, 0, 0)
    doc.setFontSize(9)
    basicInfo.forEach((row) => {
      doc.setFont(undefined, "bold")
      doc.text(row[0] + ":", 20, yPos)
      doc.setFont(undefined, "normal")
      doc.text(row[1], 50, yPos)
      
      doc.setFont(undefined, "bold")
      doc.text(row[2] + ":", 110, yPos)
      doc.setFont(undefined, "normal")
      doc.text(row[3], 140, yPos)
      
      yPos += 7
    })

    yPos += 8

    // Key Dates Section
    doc.setTextColor(30, 64, 175)
    doc.setFontSize(14)
    doc.setFont(undefined, "bold")
    doc.text("Key Dates", 20, yPos)
    yPos += 2
    doc.line(20, yPos, 60, yPos)
    yPos += 8

    const dates = [
      ["Last Scan", animal.lastScan],
      ["Last Vet Visit", animal.lastVisit],
      ["Registered On", animal.registeredDate],
    ]

    doc.setTextColor(0, 0, 0)
    doc.setFontSize(9)
    dates.forEach((date) => {
      doc.setFont(undefined, "bold")
      doc.text(date[0] + ":", 20, yPos)
      doc.setFont(undefined, "normal")
      doc.text(date[1], 60, yPos)
      yPos += 7
    })

    yPos += 8

    // Owner Information Section
    doc.setTextColor(30, 64, 175)
    doc.setFontSize(14)
    doc.setFont(undefined, "bold")
    doc.text("Owner Information", 20, yPos)
    yPos += 2
    doc.line(20, yPos, 80, yPos)
    yPos += 8

    doc.setTextColor(0, 0, 0)
    doc.setFontSize(9)
    doc.setFont(undefined, "bold")
    doc.text("Name:", 20, yPos)
    doc.setFont(undefined, "normal")
    // doc.text(animal.owner, 50, yPos) 
    doc.text(String(animal.owner || "N/A"), 50, yPos)

    yPos += 7
    doc.setFont(undefined, "bold")
    doc.text("Contact:", 20, yPos)
    doc.setFont(undefined, "normal")
    // doc.text(animal.ownerPhone, 50, yPos)
    doc.text(String(animal.ownerPhone || "N/A"), 50, yPos)


    yPos += 15

    // Check if we need a new page
    if (yPos > pageHeight - 60) {
      doc.addPage()
      yPos = 20
    }

    // Vaccination History Section
    doc.setTextColor(30, 64, 175)
    doc.setFontSize(14)
    doc.setFont(undefined, "bold")
    doc.text("Vaccination History", 20, yPos)
    yPos += 2
    doc.line(20, yPos, 85, yPos)
    yPos += 5

    const vaccinationData = vaccinations.map((vac) => [
      vac.name,
      vac.date,
      vac.nextDue,
      vac.status,
    ])

    autoTable(doc, {
      startY: yPos,
      head: [["Vaccine Name", "Date Given", "Next Due", "Status"]],
      body: vaccinationData,
      theme: "striped",
      headStyles: {
        fillColor: [37, 99, 235],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 9,
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [51, 51, 51],
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      margin: { left: 20, right: 20 },
      didParseCell: function (data) {
        if (data.column.index === 3 && data.section === "body") {
          const status = data.cell.raw as string
          if (status === "Completed") {
            data.cell.styles.textColor = [22, 101, 52]
            data.cell.styles.fontStyle = "bold"
          } else if (status === "Due") {
            data.cell.styles.textColor = [154, 52, 18]
            data.cell.styles.fontStyle = "bold"
          } else if (status === "Overdue") {
            data.cell.styles.textColor = [153, 27, 27]
            data.cell.styles.fontStyle = "bold"
          }
        }
      },
    })

    yPos = (doc as any).lastAutoTable.finalY + 15

    // Check if we need a new page
    if (yPos > pageHeight - 60) {
      doc.addPage()
      yPos = 20
    }

    // Health History Section
    doc.setTextColor(30, 64, 175)
    doc.setFontSize(14)
    doc.setFont(undefined, "bold")
    doc.text("Health History & Observations", 20, yPos)
    yPos += 2
    doc.line(20, yPos, 110, yPos)
    yPos += 5

    const healthData = healthHistory.map((record) => [
      record.date,
      record.type,
      record.description,
      record.veterinarian,
      record.severity,
    ])

    autoTable(doc, {
      startY: yPos,
      head: [["Date", "Type", "Description", "Veterinarian", "Severity"]],
      body: healthData,
      theme: "striped",
      headStyles: {
        fillColor: [37, 99, 235],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 9,
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [51, 51, 51],
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      margin: { left: 20, right: 20 },
      columnStyles: {
        2: { cellWidth: 60 },
      },
      didParseCell: function (data) {
        if (data.column.index === 4 && data.section === "body") {
          const severity = data.cell.raw as string
          if (severity === "Normal") {
            data.cell.styles.textColor = [22, 101, 52]
            data.cell.styles.fontStyle = "bold"
          } else if (severity === "Moderate") {
            data.cell.styles.textColor = [154, 52, 18]
            data.cell.styles.fontStyle = "bold"
          } else if (severity === "Severe") {
            data.cell.styles.textColor = [153, 27, 27]
            data.cell.styles.fontStyle = "bold"
          }
        }
      },
    })

    // Footer
    const totalPages = doc.getNumberOfPages()
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.setTextColor(100, 116, 139)
      doc.setFont(undefined, "normal")
      doc.text(
        "RFID Animal Health Management System - Confidential Report",
        pageWidth / 2,
        pageHeight - 10,
        { align: "center" }
      )
      doc.text(`Page ${i} of ${totalPages}`, pageWidth - 20, pageHeight - 10, {
        align: "right",
      })
    }

    // Save the PDF
    const fileName = `Animal_Report_${animal.name.replace(/\s+/g, "_")}_${animal.rfid}_${new Date().toISOString().split("T")[0]}.pdf`
    doc.save(fileName)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Animal Health Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Animal Photo and Basic Info */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <div className="aspect-square relative rounded-lg overflow-hidden border-2 border-gray-200">
                {animal.photo ? (
                  <Image src={animal.photo || "/placeholder.svg"} alt={animal.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <Activity className="h-20 w-20 text-gray-400" />
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{animal.name}</h3>
                  <Badge className={`${statusColor[animal.status]} border text-sm px-3 py-1`}>{animal.status}</Badge>
                </div>
                <p className="text-gray-600">RFID: {animal.rfid}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 mb-1">Type</p>
                    <p className="font-semibold text-gray-900">{animal.type}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 mb-1">Breed</p>
                    <p className="font-semibold text-gray-900">{animal.breed}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 mb-1">Age</p>
                    <p className="font-semibold text-gray-900">{animal.age}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 mb-1">Gender</p>
                    <p className="font-semibold text-gray-900">{animal.gender}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 mb-1">Weight</p>
                    <p className="font-semibold text-gray-900">{animal.weight}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="font-semibold text-gray-900 flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {animal.location}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Key Dates */}
          <Card className="shadow-sm border-l-4 border-l-blue-600">
            <CardContent className="p-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Last Scan</p>
                    <p className="font-semibold text-gray-900">{animal.lastScan}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Last Vet Visit</p>
                    <p className="font-semibold text-gray-900">{animal.lastVisit}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Registered On</p>
                    <p className="font-semibold text-gray-900">{animal.registeredDate}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Owner Information */}
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Owner Information
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-semibold text-gray-900">{animal.owner}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="font-semibold text-gray-900 flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {animal.ownerPhone}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vaccination History */}
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Syringe className="h-5 w-5 text-green-600" />
                Vaccination History
              </h4>
              <div className="space-y-3">
                {vaccinations.map((vac) => (
                  <div key={vac.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{vac.name}</p>
                      <p className="text-sm text-gray-600">
                        Given: {vac.date} | Next Due: {vac.nextDue}
                      </p>
                    </div>
                    <Badge
                      className={`${
                        vac.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : vac.status === "Due"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {vac.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Health History & Observations */}
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-600" />
                Recent Health History & Observations
              </h4>
              <div className="space-y-3">
                {healthHistory.map((record) => (
                  <div key={record.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {record.severity === "Normal" ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <AlertCircle
                            className={`h-5 w-5 ${record.severity === "Moderate" ? "text-orange-600" : "text-red-600"}`}
                          />
                        )}
                        <div>
                          <p className="font-semibold text-gray-900">{record.type}</p>
                          <p className="text-xs text-gray-500">{record.date}</p>
                        </div>
                      </div>
                      <Badge
                        className={`${
                          record.severity === "Normal"
                            ? "bg-green-100 text-green-800"
                            : record.severity === "Moderate"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {record.severity}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{record.description}</p>
                    <p className="text-xs text-gray-500">Veterinarian: {record.veterinarian}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700">Update Health Record</Button>
            <Button 
              variant="outline" 
              className="flex-1 bg-transparent hover:bg-gray-100"
              onClick={downloadReport}
            >
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
