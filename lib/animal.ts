// "use client"

// import { auth } from "./auth"

// export interface Animal {
//   id: string
//   tagId: string
//   type: string
//   healthStatus: "Healthy" | "At Risk" | "Sick"
//   image?: string
//   registeredAt: string
// }

// function getAnimalKey() {
//   const farmer = auth.getFarmerData()
//   if (!farmer) return null
//   return `nlhms_animals_${farmer.mobile}`
// }

// export const animalStore = {
//   getAll(): Animal[] {
//     const key = getAnimalKey()
//     if (!key) return []
//     const data = localStorage.getItem(key)
//     return data ? JSON.parse(data) : []
//   },

//   add(animal: Animal) {
//     const key = getAnimalKey()
//     if (!key) return

//     const animals = this.getAll()
//     animals.push(animal)
//     localStorage.setItem(key, JSON.stringify(animals))

//     // update farmer totalAnimals
//     const farmer = auth.getFarmerData()
//     if (farmer) {
//       farmer.totalAnimals = animals.length
//       localStorage.setItem("nlhms_farmer", JSON.stringify(farmer))
//     }
//   },

//   clear() {
//     const key = getAnimalKey()
//     if (key) localStorage.removeItem(key)
//   },
// }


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
  // ✅ THIS WAS MISSING
  getAnimals(): Animal[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(ANIMAL_KEY)
    return data ? JSON.parse(data) : []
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

// "use client"

// export interface Animal {
//   rfid: string
//   name: string
//   type: string
//   breed: string
//   age: string
//   gender: string
//   status: "Healthy" | "At Risk" | "Critical"
//   photo?: string
// }

// // 🔑 key per farmer
// const getAnimalKey = (mobile: string) => `nlhms_animals_${mobile}`

// export const animalStore = {
//   getAnimals(mobile: string): Animal[] {
//     if (typeof window === "undefined") return []
//     const data = localStorage.getItem(getAnimalKey(mobile))
//     return data ? JSON.parse(data) : []
//   },

//   addAnimal(mobile: string, animal: Animal) {
//     if (typeof window === "undefined") return
//     const animals = this.getAnimals(mobile)
//     animals.push(animal)
//     localStorage.setItem(getAnimalKey(mobile), JSON.stringify(animals))
//   },

//   clearAnimals(mobile: string) {
//     if (typeof window === "undefined") return
//     localStorage.removeItem(getAnimalKey(mobile))
//   },
// }
