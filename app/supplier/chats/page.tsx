"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, MessageCircle, Search, Filter, Phone, Video, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { format } from "date-fns"

interface SupplierMessage {
  id: string
  senderId: string
  senderName: string
  senderType: "customer" | "supplier"
  message: string
  timestamp: Date
  productId?: string
  productName?: string
}

interface SupplierChatRoom {
  id: string
  customerId: string
  customerName: string
  supplierId: string
  supplierName: string
  productId: string
  productName: string
  productPrice: number
  lastMessage?: SupplierMessage
  isActive: boolean
  unreadCount: number
  createdAt: Date
}

export default function SupplierChatsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedChat, setSelectedChat] = useState<SupplierChatRoom | null>(null)
  const [newMessage, setNewMessage] = useState("")

  // Mock data - in real app, fetch from API
  const [chatRooms] = useState<SupplierChatRoom[]>([
    {
      id: "chat_1",
      customerId: "customer_1",
      customerName: "John Banda",
      supplierId: "supplier_1",
      supplierName: "Premium Electronics Store",
      productId: "1",
      productName: "Wireless Bluetooth Headphones",
      productPrice: 120000,
      lastMessage: {
        id: "msg_1",
        senderId: "customer_1",
        senderName: "John Banda",
        senderType: "customer",
        message: "Can you offer a better price for bulk orders?",
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      },
      isActive: true,
      unreadCount: 2,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
    {
      id: "chat_2",
      customerId: "customer_2",
      customerName: "Mary Phiri",
      supplierId: "supplier_1",
      supplierName: "Premium Electronics Store",
      productId: "2",
      productName: "Smart Fitness Watch",
      productPrice: 300000,
      lastMessage: {
        id: "msg_2",
        senderId: "supplier_1",
        senderName: "Premium Electronics Store",
        senderType: "supplier",
        message: "Yes, we offer free delivery within Lilongwe!",
        timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      },
      isActive: true,
      unreadCount: 0,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    },
    {
      id: "chat_3",
      customerId: "customer_3",
      customerName: "Peter Mwale",
      supplierId: "supplier_1",
      supplierName: "Premium Electronics Store",
      productId: "5",
      productName: "Portable Phone Charger",
      productPrice: 45000,
      lastMessage: {
        id: "msg_3",
        senderId: "customer_3",
        senderName: "Peter Mwale",
        senderType: "customer",
        message: "Is this compatible with iPhone 15?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
      },
      isActive: true,
      unreadCount: 1,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    },
  ])

  const [messages] = useState<{ [roomId: string]: SupplierMessage[] }>({
    chat_1: [
      {
        id: "msg_1_1",
        senderId: "customer_1",
        senderName: "John Banda",
        senderType: "customer",
        message: "Hi! I'm interested in the Wireless Bluetooth Headphones. Can we discuss the price?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        productId: "1",
        productName: "Wireless Bluetooth Headphones",
      },
      {
        id: "msg_1_2",
        senderId: "supplier_1",
        senderName: "Premium Electronics Store",
        senderType: "supplier",
        message:
          "Hello John! Thanks for your interest. The current price is MWK 120,000. For bulk orders (5+ units), I can offer 10% discount.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 1000 * 60 * 5),
      },
      {
        id: "msg_1_3",
        senderId: "customer_1",
        senderName: "John Banda",
        senderType: "customer",
        message: "Can you offer a better price for bulk orders?",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
      },
    ],
  })

  const filteredChats = chatRooms.filter(
    (chat) =>
      chat.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.productName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalUnread = chatRooms.reduce((sum, chat) => sum + chat.unreadCount, 0)

  const handleSendMessage = () => {
    if (!selectedChat || !newMessage.trim()) return

    // In real app, send message to backend
    console.log("Sending message:", newMessage)
    setNewMessage("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/supplier/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-xl font-semibold">Customer Chats</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary">{totalUnread} unread</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Chat List */}
          <div className="lg:col-span-1">
            <Card className="h-full flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Active Chats</CardTitle>
                  <Button variant="ghost" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search chats..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full">
                  <div className="space-y-1 p-4">
                    {filteredChats.map((chat) => (
                      <div
                        key={chat.id}
                        className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedChat?.id === chat.id ? "bg-primary/10" : "hover:bg-muted"
                        }`}
                        onClick={() => setSelectedChat(chat)}
                      >
                        <Avatar>
                          <AvatarFallback>{chat.customerName.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium truncate">{chat.customerName}</p>
                            <div className="flex items-center space-x-2">
                              {chat.unreadCount > 0 && (
                                <Badge variant="destructive" className="h-5 w-5 p-0 text-xs">
                                  {chat.unreadCount}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground">
                                {chat.lastMessage && format(new Date(chat.lastMessage.timestamp), "HH:mm")}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{chat.productName}</p>
                          {chat.lastMessage && (
                            <p className="text-sm text-muted-foreground truncate">
                              {chat.lastMessage.senderType === "customer" ? "" : "You: "}
                              {chat.lastMessage.message}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-2">
            {selectedChat ? (
              <Card className="h-full flex flex-col">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback>{selectedChat.customerName.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{selectedChat.customerName}</h3>
                      <p className="text-sm text-muted-foreground">{selectedChat.productName}</p>
                      <p className="text-sm font-medium text-primary">
                        MWK {selectedChat.productPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 p-0 flex flex-col">
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      {(messages[selectedChat.id] || []).map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.senderType === "supplier" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg px-3 py-2 ${
                              message.senderType === "supplier" ? "bg-primary text-primary-foreground" : "bg-muted"
                            }`}
                          >
                            <p className="text-sm">{message.message}</p>
                            <p className="text-xs opacity-70 mt-1">{format(new Date(message.timestamp), "HH:mm")}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>

                  <div className="border-t p-4">
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault()
                            handleSendMessage()
                          }
                        }}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                        Send
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNewMessage("I can offer you a 10% discount on this item!")}
                      >
                        💰 Offer discount
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNewMessage("We offer free delivery within the city!")}
                      >
                        🚚 Free delivery
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNewMessage("This product comes with a 2-year warranty!")}
                      >
                        🛡️ Warranty info
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Select a chat</h3>
                  <p className="text-muted-foreground">
                    Choose a conversation from the list to start chatting with customers
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
