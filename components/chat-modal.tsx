"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { X, Send, Phone, Video, MoreVertical, Smile, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useChat } from "@/lib/chat-context"
import { useAuth } from "@/lib/auth-context"
import { format } from "date-fns"

export function ChatModal() {
  const { activeChatRoom, messages, isChatOpen, closeChat, sendMessage, markAsRead, chatRooms, setActiveChatRoom } =
    useChat()
  const { user } = useAuth()
  const [newMessage, setNewMessage] = useState("")
  const [showChatList, setShowChatList] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (activeChatRoom) {
      markAsRead(activeChatRoom.id)
      setShowChatList(false)
    }
  }, [activeChatRoom, markAsRead])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim() && activeChatRoom) {
      sendMessage(newMessage, activeChatRoom.productId, activeChatRoom.productName)
      setNewMessage("")
    }
  }

  const quickResponses = [
    "What's the best price you can offer?",
    "Is this item still available?",
    "Can you provide more details?",
    "What about bulk discounts?",
    "How long is the warranty?",
    "When can you deliver this?",
  ]

  if (!isChatOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl h-[600px] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-3">
            {!showChatList && activeChatRoom ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => setShowChatList(true)} className="mr-2">
                  ←
                </Button>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={activeChatRoom.productImage || "/placeholder.svg"} />
                  <AvatarFallback>{activeChatRoom.supplierName[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{activeChatRoom.supplierName}</h3>
                  <p className="text-sm text-gray-600">{activeChatRoom.productName}</p>
                </div>
              </>
            ) : (
              <div>
                <h3 className="font-semibold">Your Chats</h3>
                <p className="text-sm text-gray-600">{chatRooms.length} conversations</p>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            {!showChatList && activeChatRoom && (
              <>
                <Button variant="ghost" size="sm">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </>
            )}
            <Button variant="ghost" size="sm" onClick={closeChat}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 p-0 flex">
          {showChatList || !activeChatRoom ? (
            // Chat List View
            <div className="w-full">
              <div className="p-4 border-b">
                <h4 className="font-medium mb-2">Recent Conversations</h4>
              </div>
              <div className="overflow-y-auto h-full">
                {chatRooms.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No conversations yet</p>
                    <p className="text-sm">Start chatting with suppliers about products you&apos;re interested in!</p>
                  </div>
                ) : (
                  chatRooms.map((room) => (
                    <div
                      key={room.id}
                      className="p-4 border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => setActiveChatRoom(room)}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={room.productImage || "/placeholder.svg"} />
                          <AvatarFallback>{room.supplierName[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium truncate">{room.supplierName}</h4>
                            {room.unreadCount > 0 && (
                              <Badge variant="destructive" className="ml-2">
                                {room.unreadCount}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 truncate">{room.productName}</p>
                          {room.lastMessage && (
                            <p className="text-xs text-gray-500 truncate mt-1">{room.lastMessage.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            // Chat Conversation View
            <div className="flex-1 flex flex-col">
              {/* Product Info Bar */}
              <div className="p-3 bg-gray-50 border-b flex items-center space-x-3">
                <Image
                  src={activeChatRoom.productImage || "/placeholder.svg"}
                  alt={activeChatRoom.productName}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded object-cover"
                />
                <div>
                  <p className="font-medium text-sm">{activeChatRoom.productName}</p>
                  <p className="text-xs text-gray-600">Discussing this product</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Start your conversation</p>
                    <p className="text-sm">Ask questions about the product or negotiate pricing!</p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === user?.id ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.senderId === user?.id ? "bg-green-600 text-white" : "bg-gray-200 text-gray-900"
                        }`}
                      >
                        <p className="text-sm">{message.message}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.senderId === user?.id ? "text-green-100" : "text-gray-500"
                          }`}
                        >
                          {format(new Date(message.timestamp), "HH:mm")}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Responses */}
              <div className="p-3 border-t bg-gray-50">
                <div className="flex flex-wrap gap-2 mb-3">
                  {quickResponses.slice(0, 3).map((response, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-transparent"
                      onClick={() => {
                        sendMessage(response, activeChatRoom.productId, activeChatRoom.productName)
                      }}
                    >
                      {response}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t">
                <div className="flex items-center space-x-2">
                  <Button type="button" variant="ghost" size="sm">
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button type="submit" size="sm" disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
