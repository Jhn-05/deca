"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth-context"

export interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface Order {
  id: string
  userId: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  paymentMethod: string
  shippingAddress: {
    name: string
    address: string
    city: string
    phone: string
  }
  trackingNumber?: string
  estimatedDelivery?: string
  notes?: string
}

interface OrdersContextType {
  orders: Order[]
  isLoading: boolean
  createOrder: (orderData: Omit<Order, "id" | "userId" | "date">) => Promise<string>
  getOrderById: (id: string) => Order | undefined
  getUserOrders: () => Order[]
  updateOrderStatus: (orderId: string, status: Order["status"]) => void
  cancelOrder: (orderId: string) => boolean
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export const OrdersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem("shophub-orders")
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders))
      } catch (error) {
        console.error("Error loading orders from localStorage:", error)
      }
    }
    setIsLoading(false)
  }, [])

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("shophub-orders", JSON.stringify(orders))
    }
  }, [orders, isLoading])

  const createOrder = async (orderData: Omit<Order, "id" | "userId" | "date">): Promise<string> => {
    if (!user) {
      throw new Error("User must be authenticated to create an order")
    }

    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      userId: user.id,
      date: new Date().toISOString(),
      trackingNumber: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    }

    setOrders((prevOrders) => [newOrder, ...prevOrders])
    return orderId
  }

  const getOrderById = (id: string): Order | undefined => {
    return orders.find((order) => order.id === id)
  }

  const getUserOrders = (): Order[] => {
    if (!user) return []
    return orders
      .filter((order) => order.userId === user.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prevOrders) => prevOrders.map((order) => (order.id === orderId ? { ...order, status } : order)))
  }

  const cancelOrder = (orderId: string): boolean => {
    const order = getOrderById(orderId)
    if (!order || order.status === "shipped" || order.status === "delivered") {
      return false
    }

    updateOrderStatus(orderId, "cancelled")
    return true
  }

  return (
    <OrdersContext.Provider
      value={{
        orders,
        isLoading,
        createOrder,
        getOrderById,
        getUserOrders,
        updateOrderStatus,
        cancelOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

export const useOrders = () => {
  const context = useContext(OrdersContext)
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrdersProvider")
  }
  return context
}
