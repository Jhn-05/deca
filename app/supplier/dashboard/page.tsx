import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"
import { Overview } from "@/components/overview"
import { RecentSales } from "@/components/recent-sales"
import Link from "next/link"

const DashboardPage = () => {
  return (
    <div className="container mx-auto py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold">Total Sales</h3>
              <p className="text-sm text-muted-foreground">Last 30 days</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">$45,231.89</p>
              <p className="text-sm text-muted-foreground">+20.1%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold">New Orders</h3>
              <p className="text-sm text-muted-foreground">Last 30 days</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">1,234</p>
              <p className="text-sm text-muted-foreground">+12%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold">Products Sold</h3>
              <p className="text-sm text-muted-foreground">Last 30 days</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">2,345</p>
              <p className="text-sm text-muted-foreground">+15%</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold">Active Users</h3>
              <p className="text-sm text-muted-foreground">Currently online</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">456</p>
              <p className="text-sm text-muted-foreground">+5%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 mt-8">
        <Overview />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        <RecentSales />

        <Link href="/supplier/chats">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Customer Chats</h3>
                  <p className="text-sm text-muted-foreground">Negotiate with customers</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Active chats</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}

export default DashboardPage
