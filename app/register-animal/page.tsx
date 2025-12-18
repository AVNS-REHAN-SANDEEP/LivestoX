"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sprout, Upload, Check, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function RegisterAnimalPage() {
  const [formData, setFormData] = useState({
    rfidTag: "",
    animalType: "",
    breed: "",
    age: "",
    gender: "",
  })
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPhotoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, boolean> = {}
    if (!formData.rfidTag) newErrors.rfidTag = true
    if (!formData.animalType) newErrors.animalType = true
    if (!formData.gender) newErrors.gender = true

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Mock submission
    setIsSubmitted(true)
  }

  if (isSubmitted) {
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

        {/* Success Message */}
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="max-w-lg mx-auto">
            <Card className="shadow-lg border-2 border-secondary">
              <CardContent className="pt-12 pb-8 text-center">
                <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                  <Check className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Registration Successful!</h2>
                <p className="text-muted-foreground mb-6">Animal has been successfully registered in the system</p>
                <div className="bg-muted p-4 rounded-lg mb-6 text-left space-y-2">
                  <p className="text-sm">
                    <strong>RFID Tag:</strong> {formData.rfidTag}
                  </p>
                  <p className="text-sm">
                    <strong>Animal Type:</strong> {formData.animalType}
                  </p>
                  {formData.breed && (
                    <p className="text-sm">
                      <strong>Breed:</strong> {formData.breed}
                    </p>
                  )}
                </div>
                <Link href="/">
                  <Button className="w-full">Return to Dashboard</Button>
                </Link>
              </CardContent>
            </Card>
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
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Link href="/">
            <Button variant="ghost" className="mb-4 -ml-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>

          {/* Form Card */}
          <Card className="shadow-lg">
            <CardHeader className="space-y-1 border-b bg-muted/30">
              <CardTitle className="text-2xl">Register New Animal</CardTitle>
              <CardDescription>Fill in the details below to register an animal in the system</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label htmlFor="photo">Animal Photo</Label>
                  <div className="flex flex-col gap-4">
                    {photoPreview ? (
                      <div className="relative w-full h-48 border-2 border-dashed border-muted-foreground/25 rounded-lg overflow-hidden">
                        <img
                          src={photoPreview || "/placeholder.svg"}
                          alt="Animal preview"
                          className="w-full h-full object-cover"
                        />
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          className="absolute top-2 right-2"
                          onClick={() => {
                            setPhotoFile(null)
                            setPhotoPreview(null)
                          }}
                        >
                          Change
                        </Button>
                      </div>
                    ) : (
                      <label
                        htmlFor="photo"
                        className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-muted-foreground/25 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                      >
                        <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground mb-1">Click to upload animal photo</p>
                        <p className="text-xs text-muted-foreground">JPG, PNG up to 5MB</p>
                        <Input
                          id="photo"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhotoChange}
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* RFID Tag */}
                <div className="space-y-2">
                  <Label htmlFor="rfidTag">
                    RFID Tag Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="rfidTag"
                    placeholder="Enter RFID tag number"
                    value={formData.rfidTag}
                    onChange={(e) => {
                      setFormData({ ...formData, rfidTag: e.target.value })
                      setErrors({ ...errors, rfidTag: false })
                    }}
                    className={errors.rfidTag ? "border-destructive" : ""}
                  />
                  {errors.rfidTag && <p className="text-xs text-destructive">This field is required</p>}
                </div>

                {/* Animal Type and Breed */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="animalType">
                      Animal Type <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.animalType}
                      onValueChange={(value) => {
                        setFormData({ ...formData, animalType: value })
                        setErrors({ ...errors, animalType: false })
                      }}
                    >
                      <SelectTrigger id="animalType" className={errors.animalType ? "border-destructive" : ""}>
                        <SelectValue placeholder="Select animal type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cattle">Cattle (गाय/बैल)</SelectItem>
                        <SelectItem value="buffalo">Buffalo (भैंस)</SelectItem>
                        <SelectItem value="goat">Goat (बकरी)</SelectItem>
                        <SelectItem value="sheep">Sheep (भेड़)</SelectItem>
                        <SelectItem value="pig">Pig (सूअर)</SelectItem>
                        <SelectItem value="poultry">Poultry (मुर्गी)</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.animalType && <p className="text-xs text-destructive">This field is required</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="breed">Breed (नस्ल)</Label>
                    <Input
                      id="breed"
                      placeholder="e.g., Gir, Murrah, etc."
                      value={formData.breed}
                      onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                    />
                  </div>
                </div>

                {/* Age and Gender */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age (उम्र)</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Age in years"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">
                      Gender (लिंग) <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => {
                        setFormData({ ...formData, gender: value })
                        setErrors({ ...errors, gender: false })
                      }}
                    >
                      <SelectTrigger id="gender" className={errors.gender ? "border-destructive" : ""}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male (नर)</SelectItem>
                        <SelectItem value="female">Female (मादा)</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.gender && <p className="text-xs text-destructive">This field is required</p>}
                  </div>
                </div>

                {/* Help Text */}
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> Fields marked with <span className="text-destructive">*</span> are required.
                    Please ensure all information is accurate.
                  </p>
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full h-12 text-base">
                  Register Animal
                </Button>
              </form>
            </CardContent>
          </Card>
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
