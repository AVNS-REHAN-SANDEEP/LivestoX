"use client"

export interface Animal {
  rfid: string
  name: string
  type: string
  breed: string
  age: string
  gender: string
  status: "Healthy" | "At Risk" | "Critical"
  photo?: string
}

const ANIMAL_KEY = "nlhms_animals"

export const animalStore = {
  getAnimals(): Animal[] {
    if (typeof window === "undefined") return []

    const data = localStorage.getItem(ANIMAL_KEY)
    try {
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  addAnimal(animal: Animal) {
    if (typeof window === "undefined") return

    const animals = this.getAnimals()
    animals.push(animal)
    localStorage.setItem(ANIMAL_KEY, JSON.stringify(animals))
  },

  clearAnimals() {
    if (typeof window === "undefined") return
    localStorage.removeItem(ANIMAL_KEY)
  },
}
