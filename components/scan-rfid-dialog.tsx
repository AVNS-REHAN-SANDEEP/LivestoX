"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Scan, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface ScanRfidDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ScanRfidDialog({ open, onOpenChange }: ScanRfidDialogProps) {
  const [rfidTag, setRfidTag] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const router = useRouter()

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault()
    setIsScanning(true)
    setTimeout(() => {
      router.push(`/animal/${rfidTag}`)
      setIsScanning(false)
      handleClose()
    }, 1500)
  }

  const handleClose = () => {
    setRfidTag("")
    setIsScanning(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>Scan RFID Tag</DialogTitle>
          <DialogDescription>Enter the RFID tag number to view complete animal health profile</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleScan} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="scanRfid">RFID Tag Number</Label>
            <div className="flex gap-2">
              <Input
                id="scanRfid"
                placeholder="Enter or scan RFID tag"
                value={rfidTag}
                onChange={(e) => setRfidTag(e.target.value)}
                required
                disabled={isScanning}
              />
              <Button type="submit" size="icon" disabled={isScanning}>
                {isScanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scan className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {isScanning && (
            <div className="flex items-center justify-center gap-2 p-4 bg-primary/10 rounded-lg">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <p className="text-sm font-medium text-primary">Scanning RFID tag...</p>
            </div>
          )}

          <div className="bg-muted p-4 rounded-lg space-y-2">
            <p className="text-sm font-medium">Instructions:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use your RFID scanner to scan the animal tag</li>
              <li>• Or enter the tag number manually</li>
              <li>• Try tag ending in '1' for At Risk status</li>
              <li>• Try tag ending in '7' for Critical status</li>
            </ul>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
