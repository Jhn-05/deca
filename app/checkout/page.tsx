import { User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CheckoutPage() {
  return (
    <div>
      <header className="bg-gray-100 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Checkout</h1>
          <div>
            <Link href="/account">
              <Button variant="ghost" size="sm">
                <User className="h-5 w-5 mr-2" />
                <span className="hidden md:inline">Account</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
            {/* Shipping form or details here */}
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            {/* Order summary details here */}
          </div>
        </div>
      </main>
    </div>
  )
}
