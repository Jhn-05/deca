"use client"

import { useState } from "react"
import { Smartphone, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface MobileMoneyPaymentProps {
  provider: "airtel" | "tnm"
  amount: number
  onSuccess: (transactionId: string) => void
  onError: (error: string) => void
}

export function MobileMoneyPayment({ provider, amount, onSuccess, onError }: MobileMoneyPaymentProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState<"input" | "processing" | "confirm" | "success" | "error">("input")
  const [transactionId, setTransactionId] = useState("")

  const providerConfig = {
    airtel: {
      name: "Airtel Money",
      color: "red",
      ussd: "*115#",
      merchantCode: "123456",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      textColor: "text-red-800",
    },
    tnm: {
      name: "TNM Mpamba",
      color: "blue",
      ussd: "*444#",
      merchantCode: "789012",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-800",
    },
  }

  const config = providerConfig[provider]

  const handleInitiatePayment = async () => {
    if (!phoneNumber) {
      onError("Please enter your phone number")
      return
    }

    setIsProcessing(true)
    setStep("processing")

    try {
      // Simulate API call to initiate mobile money payment
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Generate mock transaction ID
      const mockTransactionId = `${provider.toUpperCase()}${Date.now()}`
      setTransactionId(mockTransactionId)
      setStep("confirm")
    } catch (error) {
      setStep("error")
      onError("Failed to initiate payment. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleConfirmPayment = async () => {
    setIsProcessing(true)

    try {
      // Simulate payment confirmation
      await new Promise((resolve) => setTimeout(resolve, 3000))
      setStep("success")
      onSuccess(transactionId)
    } catch (error) {
      setStep("error")
      onError("Payment confirmation failed. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Card className={`${config.bgColor} ${config.borderColor}`}>
      <CardHeader>
        <CardTitle className={`flex items-center space-x-2 ${config.textColor}`}>
          <Smartphone className="h-5 w-5" />
          <span>{config.name} Payment</span>
        </CardTitle>
        <CardDescription>
          Pay MWK {amount.toLocaleString()} using {config.name}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === "input" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder={provider === "airtel" ? "0991 234 567" : "0881 234 567"}
                className="bg-white"
              />
            </div>
            <Button onClick={handleInitiatePayment} className="w-full" disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Initiating Payment...
                </>
              ) : (
                `Pay with ${config.name}`
              )}
            </Button>
          </>
        )}

        {step === "processing" && (
          <div className="text-center py-6">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="font-medium">Initiating payment...</p>
            <p className="text-sm text-muted-foreground">Please wait while we process your request</p>
          </div>
        )}

        {step === "confirm" && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg border">
              <h4 className="font-semibold mb-3">Complete Payment on Your Phone</h4>
              <div className={`text-sm ${config.textColor} space-y-2`}>
                <p>1. Check your phone for a payment prompt</p>
                <p>
                  2. Or dial <strong>{config.ussd}</strong> on your {provider === "airtel" ? "Airtel" : "TNM"} phone
                </p>
                <p>3. Select &quot;Send Money&quot; or &quot;Pay Bill&quot;</p>
                <p>
                  4. Enter merchant code: <strong>{config.merchantCode}</strong>
                </p>
                <p>
                  5. Enter amount: <strong>MWK {amount.toLocaleString()}</strong>
                </p>
                <p>6. Confirm with your PIN</p>
              </div>
            </div>

            <div className="bg-white p-3 rounded border">
              <p className="text-xs text-muted-foreground mb-1">Transaction Reference:</p>
              <p className="font-mono text-sm">{transactionId}</p>
            </div>

            <Button onClick={handleConfirmPayment} className="w-full" disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Confirming Payment...
                </>
              ) : (
                "I've Completed the Payment"
              )}
            </Button>
          </div>
        )}

        {step === "success" && (
          <div className="text-center py-6">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-green-800 mb-2">Payment Successful!</h3>
            <p className="text-sm text-green-700 mb-4">
              Your payment of MWK {amount.toLocaleString()} has been confirmed.
            </p>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Transaction ID: {transactionId}
            </Badge>
          </div>
        )}

        {step === "error" && (
          <div className="text-center py-6">
            <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h3 className="font-semibold text-red-800 mb-2">Payment Failed</h3>
            <p className="text-sm text-red-700 mb-4">There was an issue processing your payment. Please try again.</p>
            <Button onClick={() => setStep("input")} variant="outline">
              Try Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
