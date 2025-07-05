"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useChat } from "@/lib/chat-context"
import { useAuth } from "@/lib/auth-context"

export function ChatButton() {
  const { unreadCount, totalMessages, setActiveChatRoom, chatRooms, isChatOpen, openChat, closeChat } = useChat()
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) return null

  const handleChatClick = () => {
    if (isChatOpen) {
      closeChat()
    } else {
      openChat()
      // Open most recent chat room if available
      const mostRecentRoom = chatRooms.sort(
        (a, b) =>
          new Date(b.lastMessage?.timestamp || b.createdAt).getTime() -
          new Date(a.lastMessage?.timestamp || a.createdAt).getTime(),
      )[0]

      if (mostRecentRoom) {
        setActiveChatRoom(mostRecentRoom)
      }
    }
  }

  return (
    <Button variant="ghost" size="sm" className="relative" onClick={handleChatClick}>
      <MessageCircle className="h-5 w-5" />
      {totalMessages > 0 && (
        <Badge
          variant={unreadCount > 0 ? "destructive" : "secondary"}
          className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {totalMessages > 99 ? "99+" : totalMessages}
        </Badge>
      )}
      <span className="sr-only">
        Chat with {totalMessages} total messages {unreadCount > 0 && `(${unreadCount} unread)`}
      </span>
    </Button>
  )
}
