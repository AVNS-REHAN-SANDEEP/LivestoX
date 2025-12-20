"use client"

export interface FarmerAccount {
  mobile: string
  password: string
  name: string
  village: string
  district: string
  state: string
}

const USERS_KEY = "nlhms_users"

export const userStore = {
  getUsers(): FarmerAccount[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) : []
  },

  register(user: FarmerAccount) {
    const users = this.getUsers()
    users.push(user)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  },

  validateLogin(mobile: string, password: string): FarmerAccount | null {
    const users = this.getUsers()
    return users.find(
      (u) => u.mobile === mobile && u.password === password
    ) || null
  },
}
