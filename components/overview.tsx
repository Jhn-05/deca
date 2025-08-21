"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function Overview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Overview</CardTitle>
        <CardDescription>
          Your sales performance over the last 7 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] flex items-center justify-center bg-gray-50 rounded-lg">
          <p className="text-gray-500">Chart placeholder - Sales data would be displayed here</p>
        </div>
      </CardContent>
    </Card>
  )
}
