"use client"

export interface FarmerData {
  name: string
  mobile: string
  village: string
  district: string
  state: string
  totalAnimals: number
}

const AUTH_KEY = "nlhms_auth"
const FARMER_KEY = "nlhms_farmer"

export const auth = {
  login: (farmerData: FarmerData) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_KEY, "true")
      localStorage.setItem(FARMER_KEY, JSON.stringify(farmerData))
    }
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_KEY)
      localStorage.removeItem(FARMER_KEY)
    }
  },

  isAuthenticated: (): boolean => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(AUTH_KEY) === "true"
    }
    return false
  },

  getFarmerData: (): FarmerData | null => {
    if (typeof window !== "undefined") {
      const data = localStorage.getItem(FARMER_KEY)
      return data ? JSON.parse(data) : null
    }
    return null
  },
}
