"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChat } from "@/lib/chat-context"
import { useAuth } from "@/lib/auth-context"

interface ProductChatButtonProps {
  productId: string
  productName: string
  productImage: string
  supplierId: string
  supplierName: string
}

export function ProductChatButton({
  productId,
  productName,
  productImage,
  supplierId,
  supplierName,
}: ProductChatButtonProps) {
  const { createChatRoom, setActiveChatRoom, openChat, getChatRoomByProduct } = useChat()
  const { isAuthenticated } = useAuth()

  const handleChatClick = () => {
    if (!isAuthenticated) {
      // Redirect to login
      window.location.href = "/auth?redirect=" + encodeURIComponent(window.location.pathname)
      return
    }

    // Check if chat room already exists
    let chatRoom = getChatRoomByProduct(productId, supplierId)

    if (!chatRoom) {
      // Create new chat room
      chatRoom = createChatRoom(productId, productName, productImage, supplierId, supplierName)
    }

    setActiveChatRoom(chatRoom)
    openChat()
  }

  return (
    <Button onClick={handleChatClick} className="w-full bg-green-600 hover:bg-green-700">
      <MessageCircle className="h-4 w-4 mr-2" />
      Chat with Supplier
    </Button>
  )
}
