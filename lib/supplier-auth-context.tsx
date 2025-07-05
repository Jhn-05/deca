"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface Supplier {
  id: string
  email: string
  businessName: string
  contactName: string
  phone: string
  address: string
  avatar?: string
  isVerified: boolean
  joinedDate: string
}

interface SupplierAuthContextType {
  supplier: Supplier | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<boolean>
  signUp: (data: SupplierSignUpData) => Promise<boolean>
  signOut: () => void
  isAuthenticated: boolean
}

interface SupplierSignUpData {
  email: string
  password: string
  businessName: string
  contactName: string
  phone: string
  address: string
}

const SupplierAuthContext = createContext<SupplierAuthContextType | undefined>(undefined)

export const SupplierAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [supplier, setSupplier] = useState<Supplier | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing supplier session on mount
    const savedSupplier = localStorage.getItem("shophub-supplier")
    if (savedSupplier) {
      try {
        setSupplier(JSON.parse(savedSupplier))
      } catch (error) {
        console.error("Error loading supplier from localStorage:", error)
        localStorage.removeItem("shophub-supplier")
      }
    }
    setIsLoading(false)
  }, [])

  const signIn = async (email: string, password: string): Promise<boolean> => {
    // Demo authentication - replace with real API call
    if (email === "supplier@shophub.mw" && password === "supplier123") {
      const demoSupplier = {
        id: "sup_1",
        email: "supplier@shophub.mw",
        businessName: "Tech Solutions Ltd",
        contactName: "John Supplier",
        phone: "+265 999 123 456",
        address: "Area 47, Lilongwe, Malawi",
        avatar: "/placeholder.svg?height=40&width=40",
        isVerified: true,
        joinedDate: "2024-01-15",
      }
      setSupplier(demoSupplier)
      localStorage.setItem("shophub-supplier", JSON.stringify(demoSupplier))
      return true
    }
    return false
  }

  const signUp = async (data: SupplierSignUpData): Promise<boolean> => {
    // Demo signup - replace with real API call
    const newSupplier = {
      id: `sup_${Date.now()}`,
      email: data.email,
      businessName: data.businessName,
      contactName: data.contactName,
      phone: data.phone,
      address: data.address,
      avatar: "/placeholder.svg?height=40&width=40",
      isVerified: false,
      joinedDate: new Date().toISOString().split("T")[0],
    }
    setSupplier(newSupplier)
    localStorage.setItem("shophub-supplier", JSON.stringify(newSupplier))
    return true
  }

  const signOut = () => {
    setSupplier(null)
    localStorage.removeItem("shophub-supplier")
  }

  return (
    <SupplierAuthContext.Provider
      value={{
        supplier,
        isLoading,
        signIn,
        signUp,
        signOut,
        isAuthenticated: !!supplier,
      }}
    >
      {children}
    </SupplierAuthContext.Provider>
  )
}

export const useSupplierAuth = () => {
  const context = useContext(SupplierAuthContext)
  if (context === undefined) {
    throw new Error("useSupplierAuth must be used within a SupplierAuthProvider")
  }
  return context
}
