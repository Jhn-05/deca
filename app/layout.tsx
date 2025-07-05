import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { SupplierAuthProvider } from "@/lib/supplier-auth-context"
import { OrdersProvider } from "@/lib/orders-context"
import { ChatProvider } from "@/lib/chat-context"
import { Toaster } from "@/components/ui/toaster"
import { ChatModal } from "@/components/chat-modal"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ShopHub - Your Online Shopping Destination",
  description: "Discover amazing products at great prices on ShopHub Malawi",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <SupplierAuthProvider>
            <CartProvider>
              <OrdersProvider>
                <ChatProvider>
                  {children}
                  <ChatModal />
                  <Toaster />
                </ChatProvider>
              </OrdersProvider>
            </CartProvider>
          </SupplierAuthProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
