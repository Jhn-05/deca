"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { ChatButton } from "@/components/chat-button"

export function CartButton() {
  const { getTotalItems } = useCart()
  const { isAuthenticated } = useAuth()
  const itemCount = getTotalItems()

  const href = isAuthenticated ? "/cart" : "/signin?redirect=/cart&message=Please sign in to view your cart"

  return (
    <div className="flex items-center space-x-2">
      <ChatButton />
      <Link href={href}>
        <Button variant="ghost" size="sm" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {itemCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
            >
              {itemCount > 99 ? "99+" : itemCount}
            </Badge>
          )}
          <span className="sr-only">Shopping cart with {itemCount} items</span>
        </Button>
      </Link>
    </div>
  )
}
