"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function RecentSales() {
  // Mock data for recent sales
  const recentSales = [
    {
      id: "1",
      customer: "John Doe",
      product: "Wireless Headphones",
      amount: "MWK 120,000",
      date: "2 hours ago"
    },
    {
      id: "2", 
      customer: "Jane Smith",
      product: "Smartphone Case",
      amount: "MWK 25,000",
      date: "5 hours ago"
    },
    {
      id: "3",
      customer: "Mike Johnson", 
      product: "Bluetooth Speaker",
      amount: "MWK 85,000",
      date: "1 day ago"
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sales</CardTitle>
        <CardDescription>
          Your latest sales transactions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentSales.map((sale) => (
            <div key={sale.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{sale.customer}</p>
                <p className="text-sm text-gray-600">{sale.product}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{sale.amount}</p>
                <p className="text-sm text-gray-600">{sale.date}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
