"use client"

import { useState } from "react"
import { Building2, Copy, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface BankTransferPaymentProps {
  bank: "standard" | "nbs" | "fdh"
  amount: number
  orderReference: string
  onSuccess: (transferDetails: any) => void
  onError: (error: string) => void
}

export function BankTransferPayment({ bank, amount, orderReference, onSuccess, onError }: BankTransferPaymentProps) {
  const [transferReference, setTransferReference] = useState("")
  const [transferDate, setTransferDate] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const bankConfig = {
    standard: {
      name: "Standard Bank",
      color: "blue",
      accountName: "ShopHub Limited",
      accountNumber: "9100004567890",
      branch: "Lilongwe City Centre",
      code: "SBICMWMW",
      codeLabel: "Swift Code",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-800",
      instructions: [
        "Log into Standard Bank Mobile App or Internet Banking",
        "Select 'Transfer Money' or 'Pay Bills'",
        "Choose 'To Other Standard Bank Account'",
        "Enter the account details provided above",
        "Use your order reference in the description",
        "Complete the transfer and save the receipt",
      ],
    },
    nbs: {
      name: "NBS Bank",
      color: "green",
      accountName: "ShopHub Limited",
      accountNumber: "1000123456789",
      branch: "Lilongwe Main Branch",
      code: "280001",
      codeLabel: "Sort Code",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-800",
      instructions: [
        "Access NBS Mobile Banking or visit NBS branch",
        "Select 'Transfer Funds' option",
        "Choose 'To NBS Account'",
        "Enter the merchant account details",
        "Include order reference in transfer description",
        "Confirm transfer and keep receipt",
      ],
    },
    fdh: {
      name: "FDH Bank",
      color: "orange",
      accountName: "ShopHub Limited",
      accountNumber: "2100987654321",
      branch: "Lilongwe Branch",
      code: "210001",
      codeLabel: "Branch Code",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      textColor: "text-orange-800",
      instructions: [
        "Open FDH Mobile App or visit FDH branch",
        "Select 'Money Transfer' service",
        "Choose 'Transfer to FDH Account'",
        "Enter the provided account information",
        "Add order reference and phone number",
        "Complete transfer and save confirmation",
      ],
    },
  }

  const config = bankConfig[bank]

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
      duration: 2000,
    })
  }

  const handleSubmitTransfer = async () => {
    if (!transferReference || !transferDate) {
      onError("Please provide transfer reference and date")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call to record bank transfer
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const transferDetails = {
        bank: config.name,
        reference: transferReference,
        date: transferDate,
        amount,
        orderReference,
        notes,
        status: "pending_verification",
      }

      onSuccess(transferDetails)
    } catch (error) {
      onError("Failed to record transfer details. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className={`${config.bgColor} ${config.borderColor}`}>
      <CardHeader>
        <CardTitle className={`flex items-center space-x-2 ${config.textColor}`}>
          <Building2 className="h-5 w-5" />
          <span>{config.name} Transfer</span>
        </CardTitle>
        <CardDescription>Transfer MWK {amount.toLocaleString()} to complete your order</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Bank Account Details */}
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="font-semibold mb-3">Bank Account Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-3">
              <div>
                <p className={`font-medium ${config.textColor}`}>Account Name:</p>
                <div className="flex items-center justify-between">
                  <p>{config.accountName}</p>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(config.accountName, "Account name")}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <p className={`font-medium ${config.textColor}`}>Account Number:</p>
                <div className="flex items-center justify-between">
                  <p className="font-mono">{config.accountNumber}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(config.accountNumber, "Account number")}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className={`font-medium ${config.textColor}`}>Branch:</p>
                <p>{config.branch}</p>
              </div>
              <div>
                <p className={`font-medium ${config.textColor}`}>{config.codeLabel}:</p>
                <div className="flex items-center justify-between">
                  <p className="font-mono">{config.code}</p>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(config.code, config.codeLabel)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t">
            <div className="flex items-center justify-between">
              <p className={`font-medium ${config.textColor}`}>Amount to Transfer:</p>
              <div className="flex items-center space-x-2">
                <p className="text-lg font-bold">MWK {amount.toLocaleString()}</p>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(amount.toString(), "Amount")}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className={`font-medium ${config.textColor}`}>Reference:</p>
              <div className="flex items-center space-x-2">
                <p className="font-mono">{orderReference}</p>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(orderReference, "Reference")}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Transfer Instructions */}
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="font-semibold mb-3">How to Transfer</h4>
          <ol className={`text-sm ${config.textColor} space-y-2`}>
            {config.instructions.map((instruction, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="font-semibold min-w-[20px]">{index + 1}.</span>
                <span>{instruction}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Transfer Confirmation Form */}
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="font-semibold mb-3">Confirm Your Transfer</h4>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="transfer-ref">Transfer Reference/Receipt Number *</Label>
              <Input
                id="transfer-ref"
                value={transferReference}
                onChange={(e) => setTransferReference(e.target.value)}
                placeholder="Enter your transfer reference number"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transfer-date">Transfer Date *</Label>
              <Input
                id="transfer-date"
                type="date"
                value={transferDate}
                onChange={(e) => setTransferDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any additional information about your transfer..."
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <div className="flex items-start space-x-2">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-yellow-800 mb-1">Important Notice:</p>
              <ul className="text-yellow-700 space-y-1">
                <li>• Your order will be processed after payment verification (1-2 business days)</li>
                <li>• Keep your transfer receipt for reference</li>
                <li>• Contact support if payment is not confirmed within 48 hours</li>
                <li>• Ensure the exact amount is transferred to avoid delays</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmitTransfer}
          className="w-full"
          disabled={isSubmitting || !transferReference || !transferDate}
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Recording Transfer...
            </>
          ) : (
            <>
              <CheckCircle className="h-4 w-4 mr-2" />
              Confirm Bank Transfer
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
