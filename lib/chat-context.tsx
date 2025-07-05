"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth-context"

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  senderType: "customer" | "supplier"
  message: string
  timestamp: string
  isRead: boolean
  productId?: string
  productName?: string
}

export interface ChatRoom {
  id: string
  customerId: string
  customerName: string
  supplierId: string
  supplierName: string
  productId: string
  productName: string
  productImage: string
  lastMessage?: ChatMessage
  unreadCount: number
  isActive: boolean
  createdAt: string
}

interface ChatContextType {
  chatRooms: ChatRoom[]
  activeChatRoom: ChatRoom | null
  messages: ChatMessage[]
  unreadCount: number
  totalMessages: number
  isChatOpen: boolean
  isLoading: boolean
  setActiveChatRoom: (room: ChatRoom | null) => void
  sendMessage: (message: string, productId?: string, productName?: string) => void
  markAsRead: (roomId: string) => void
  openChat: () => void
  closeChat: () => void
  createChatRoom: (
    productId: string,
    productName: string,
    productImage: string,
    supplierId: string,
    supplierName: string,
  ) => ChatRoom
  getChatRoomByProduct: (productId: string, supplierId: string) => ChatRoom | null
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth()
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([])
  const [activeChatRoom, setActiveChatRoom] = useState<ChatRoom | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Load chat data from localStorage
  useEffect(() => {
    if (isAuthenticated && user) {
      const savedRooms = localStorage.getItem(`chatRooms_${user.id}`)
      const savedMessages = localStorage.getItem(`chatMessages_${user.id}`)

      if (savedRooms) {
        setChatRooms(JSON.parse(savedRooms))
      }
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages))
      }
    }
  }, [isAuthenticated, user])

  // Save chat data to localStorage
  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem(`chatRooms_${user.id}`, JSON.stringify(chatRooms))
    }
  }, [chatRooms, isAuthenticated, user])

  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem(`chatMessages_${user.id}`, JSON.stringify(messages))
    }
  }, [messages, isAuthenticated, user])

  // Calculate unread count
  const unreadCount = chatRooms.reduce((total, room) => total + room.unreadCount, 0)

  // Calculate total messages
  const totalMessages = messages.length

  const createChatRoom = (
    productId: string,
    productName: string,
    productImage: string,
    supplierId: string,
    supplierName: string,
  ): ChatRoom => {
    if (!user) throw new Error("User must be authenticated")

    const roomId = `${user.id}_${supplierId}_${productId}`
    const existingRoom = chatRooms.find((room) => room.id === roomId)

    if (existingRoom) {
      return existingRoom
    }

    const newRoom: ChatRoom = {
      id: roomId,
      customerId: user.id,
      customerName: user.name,
      supplierId,
      supplierName,
      productId,
      productName,
      productImage,
      unreadCount: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    }

    setChatRooms((prev) => [...prev, newRoom])
    return newRoom
  }

  const getChatRoomByProduct = (productId: string, supplierId: string): ChatRoom | null => {
    if (!user) return null
    const roomId = `${user.id}_${supplierId}_${productId}`
    return chatRooms.find((room) => room.id === roomId) || null
  }

  const sendMessage = (messageText: string, productId?: string, productName?: string) => {
    if (!user || !activeChatRoom) return

    const newMessage: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random()}`,
      senderId: user.id,
      senderName: user.name,
      senderType: "customer",
      message: messageText,
      timestamp: new Date().toISOString(),
      isRead: false,
      productId,
      productName,
    }

    setMessages((prev) => [...prev, newMessage])

    // Update chat room with last message
    setChatRooms((prev) =>
      prev.map((room) => (room.id === activeChatRoom.id ? { ...room, lastMessage: newMessage } : room)),
    )

    // Simulate supplier response after 2-5 seconds
    setTimeout(
      () => {
        const responses = [
          "Thank you for your interest! I'd be happy to help you with this product.",
          "Hello! What would you like to know about this item?",
          "Great choice! This is one of our best-selling products. How can I assist you?",
          "Hi there! I'm available to answer any questions about this product.",
          "Thanks for reaching out! What specific information do you need?",
          "Hello! I can offer you a special discount on this item. Are you interested?",
          "Hi! This product is currently in stock. Would you like to know more details?",
          "Thank you for contacting us! How many units are you looking to purchase?",
        ]

        const supplierResponse: ChatMessage = {
          id: `msg_${Date.now()}_${Math.random()}`,
          senderId: activeChatRoom.supplierId,
          senderName: activeChatRoom.supplierName,
          senderType: "supplier",
          message: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toISOString(),
          isRead: false,
          productId,
          productName,
        }

        setMessages((prev) => [...prev, supplierResponse])

        // Update unread count
        setChatRooms((prev) =>
          prev.map((room) =>
            room.id === activeChatRoom.id
              ? {
                  ...room,
                  lastMessage: supplierResponse,
                  unreadCount: room.unreadCount + 1,
                }
              : room,
          ),
        )
      },
      Math.random() * 3000 + 2000,
    )
  }

  const markAsRead = (roomId: string) => {
    setChatRooms((prev) => prev.map((room) => (room.id === roomId ? { ...room, unreadCount: 0 } : room)))

    // Mark messages as read
    setMessages((prev) =>
      prev.map((msg) => (activeChatRoom && msg.senderId !== user?.id ? { ...msg, isRead: true } : msg)),
    )
  }

  const openChat = () => setIsChatOpen(true)
  const closeChat = () => setIsChatOpen(false)

  const value: ChatContextType = {
    chatRooms,
    activeChatRoom,
    messages: messages.filter(
      (msg) =>
        activeChatRoom &&
        ((msg.senderId === user?.id && activeChatRoom.customerId === user.id) ||
          (msg.senderId === activeChatRoom.supplierId && activeChatRoom.customerId === user?.id)),
    ),
    unreadCount,
    totalMessages,
    isChatOpen,
    isLoading,
    setActiveChatRoom,
    sendMessage,
    markAsRead,
    openChat,
    closeChat,
    createChatRoom,
    getChatRoomByProduct,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider")
  }
  return context
}
