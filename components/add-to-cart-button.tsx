"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ShoppingCart, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  inStock: boolean
}

interface AddToCartButtonProps {
  product: Product
  variant?: "default" | "outline" | "secondary"
  size?: "sm" | "default" | "lg"
  className?: string
  quantity?: number
}

export function AddToCartButton({
  product,
  variant = "default",
  size = "default",
  className = "",
  quantity = 1,
}: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const { addItem, updateQuantity } = useCart()
  const { isAuthenticated } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      router.push(
        `/signin?redirect=${encodeURIComponent(window.location.pathname)}&message=Please sign in to add items to your cart`,
      )
      return
    }

    if (!product.inStock) {
      toast({
        title: "Out of Stock",
        description: "This item is currently out of stock.",
        variant: "destructive",
      })
      return
    }

    setIsAdding(true)

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 300))

      // Add item first (this will add with quantity 1 or increment by 1)
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        inStock: product.inStock,
      })
      
      // If quantity > 1, update to the desired quantity
      if (quantity > 1) {
        updateQuantity(product.id, quantity)
      }

      setJustAdded(true)

      toast({
        title: "Added to cart!",
        description: `${product.name} has been added to your cart.`,
      })

      // Reset the "just added" state after 2 seconds
      setTimeout(() => {
        setJustAdded(false)
      }, 2000)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsAdding(false)
    }
  }

  if (!product.inStock) {
    return (
      <Button variant="outline" size={size} disabled className={className}>
        <AlertCircle className="h-4 w-4 mr-2" />
        Out of Stock
      </Button>
    )
  }

  if (justAdded) {
    return (
      <Button
        variant="outline"
        size={size}
        disabled
        className={`${className} border-green-200 bg-green-50 text-green-700 hover:bg-green-50`}
      >
        <Check className="h-4 w-4 mr-2" />
        Added to Cart
      </Button>
    )
  }

  return (
    <Button variant={variant} size={size} onClick={handleAddToCart} disabled={isAdding} className={className}>
      <ShoppingCart className="h-4 w-4 mr-2" />
      {isAdding ? "Adding..." : "Add to Cart"}
    </Button>
  )
}
