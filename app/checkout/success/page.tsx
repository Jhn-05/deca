import Link from "next/link"
import { CheckCircle, Package, Smartphone, ArrowRight, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function CheckoutSuccessPage() {
  const orderDetails = {
    orderId: "ORD-2024-001",
    total: 453600,
    paymentMethod: "Airtel Money",
    estimatedDelivery: "2-3 business days",
    trackingNumber: "TRK123456789",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-primary">
              ShopHub
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been confirmed and will be processed shortly.
          </p>

          {/* Order Summary Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Order #{orderDetails.orderId}</span>
              </CardTitle>
              <CardDescription>Order confirmation details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Total Amount</span>
                <span className="font-semibold text-lg">MWK {orderDetails.total.toLocaleString()}</span>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <span>Payment Method</span>
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4 text-red-600" />
                  <span>{orderDetails.paymentMethod}</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Paid
                  </Badge>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span>Estimated Delivery</span>
                <span className="font-medium">{orderDetails.estimatedDelivery}</span>
              </div>

              <div className="flex justify-between items-center">
                <span>Tracking Number</span>
                <span className="font-mono text-sm">{orderDetails.trackingNumber}</span>
              </div>
            </CardContent>
          </Card>

          {/* Mobile Money Confirmation */}
          <Card className="mb-8 bg-red-50 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Smartphone className="h-6 w-6 text-red-600" />
                <h3 className="font-semibold text-red-800">Airtel Money Payment Confirmed</h3>
              </div>
              <p className="text-sm text-red-700 mb-4">
                Your payment of MWK {orderDetails.total.toLocaleString()} has been successfully processed through Airtel
                Money.
              </p>
              <div className="bg-white p-3 rounded border text-left">
                <p className="text-xs text-muted-foreground mb-1">Transaction Reference:</p>
                <p className="font-mono text-sm">AM240115123456789</p>
              </div>
            </CardContent>
          </Card>

          {/* Bank Transfer Confirmation */}
          {(orderDetails.paymentMethod.includes("Bank") || orderDetails.paymentMethod.includes("Transfer")) && (
            <Card className="mb-8 bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Building2 className="h-6 w-6 text-blue-600" />
                  <h3 className="font-semibold text-blue-800">Bank Transfer Recorded</h3>
                </div>
                <p className="text-sm text-blue-700 mb-4">
                  Your bank transfer details have been recorded. We will verify your payment of MWK{" "}
                  {orderDetails.total.toLocaleString()} within 1-2 business days.
                </p>
                <div className="bg-white p-3 rounded border text-left">
                  <p className="text-xs text-muted-foreground mb-1">Bank Transfer Reference:</p>
                  <p className="font-mono text-sm">BT240115123456789</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What happens next?</CardTitle>
            </CardHeader>
            <CardContent className="text-left space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-blue-600">1</span>
                </div>
                <div>
                  <p className="font-medium">Order Processing</p>
                  <p className="text-sm text-muted-foreground">
                    We&apos;ll prepare your items for shipment within 24 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-blue-600">2</span>
                </div>
                <div>
                  <p className="font-medium">Shipping Notification</p>
                  <p className="text-sm text-muted-foreground">
                    You&apos;ll receive an SMS with tracking details once shipped.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-semibold text-blue-600">3</span>
                </div>
                <div>
                  <p className="font-medium">Delivery</p>
                  <p className="text-sm text-muted-foreground">
                    Your order will be delivered within 2-3 business days.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/orders">
              <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                Track Your Order
              </Button>
            </Link>
            <Link href="/products">
              <Button className="w-full sm:w-auto">
                Continue Shopping
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Contact Support */}
          <div className="mt-12 p-6 bg-muted/50 rounded-lg">
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              If you have any questions about your order, our customer support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
              <span>📞 Call: +265 1 234 567</span>
              <span className="hidden sm:inline">•</span>
              <span>📧 Email: support@shophub.mw</span>
              <span className="hidden sm:inline">•</span>
              <span>💬 WhatsApp: +265 991 234 567</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
