import Link from "next/link"
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package, Calendar, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function AdminAnalytics() {
  const salesData = [
    { month: "Jan", revenue: 12500 * 1500, orders: 145 },
    { month: "Feb", revenue: 15200 * 1500, orders: 178 },
    { month: "Mar", revenue: 18900 * 1500, orders: 210 },
    { month: "Apr", revenue: 16800 * 1500, orders: 195 },
    { month: "May", revenue: 22100 * 1500, orders: 245 },
    { month: "Jun", revenue: 25400 * 1500, orders: 289 },
  ]

  const topCategories = [
    { name: "Electronics", sales: 45231 * 1500, percentage: 35 },
    { name: "Fashion", sales: 32145 * 1500, percentage: 25 },
    { name: "Home & Garden", sales: 25890 * 1500, percentage: 20 },
    { name: "Sports", sales: 15670 * 1500, percentage: 12 },
    { name: "Books", sales: 10234 * 1500, percentage: 8 },
  ]

  const recentActivity = [
    { type: "order", message: "New order #ORD-123 received", time: "2 minutes ago" },
    { type: "product", message: "Product 'Wireless Headphones' updated", time: "15 minutes ago" },
    { type: "user", message: "New customer registration", time: "1 hour ago" },
    { type: "order", message: "Order #ORD-120 shipped", time: "2 hours ago" },
    { type: "product", message: "Low stock alert: Gaming Mouse", time: "3 hours ago" },
  ]

  const stats = [
    {
      title: "Total Revenue",
      value: "MWK 193,846,500",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      period: "This month",
    },
    {
      title: "Total Orders",
      value: "1,429",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      period: "This month",
    },
    {
      title: "New Customers",
      value: "342",
      change: "+15.3%",
      trend: "up",
      icon: Users,
      period: "This month",
    },
    {
      title: "Conversion Rate",
      value: "3.2%",
      change: "-0.5%",
      trend: "down",
      icon: BarChart3,
      period: "This month",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/admin" className="text-2xl font-bold text-primary">
                ShopHub Admin
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/admin" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Dashboard
                </Link>
                <Link href="/admin/products" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Products
                </Link>
                <Link href="/admin/orders" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Orders
                </Link>
                <Link href="/admin/users" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Users
                </Link>
                <Link href="/admin/analytics" className="text-sm font-medium text-primary">
                  Analytics
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Last 30 days
              </Badge>
              <Link href="/">
                <Badge variant="outline">View Store</Badge>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Track your store&apos;s performance and growth</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                  <span className="ml-1">{stat.period}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>Monthly revenue and order trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {salesData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-medium w-8">{data.month}</span>
                      <div className="flex-1">
                        <Progress value={(data.revenue / (25400 * 1500)) * 100} className="h-2 w-32" />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">MWK {data.revenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{data.orders} orders</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Top Categories</CardTitle>
              <CardDescription>Best performing product categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topCategories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-medium">{category.name}</span>
                      <Progress value={category.percentage} className="h-2 w-24" />
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">MWK {category.sales.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{category.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates and changes in your store</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0">
                      {activity.type === "order" && <ShoppingCart className="h-5 w-5 text-blue-500" />}
                      {activity.type === "product" && <Package className="h-5 w-5 text-green-500" />}
                      {activity.type === "user" && <Users className="h-5 w-5 text-purple-500" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
              <CardDescription>Key performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Average Order Value</span>
                  <span className="text-sm font-bold">MWK 134,250</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Customer Retention</span>
                  <span className="text-sm font-bold">68%</span>
                </div>
                <Progress value={68} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Cart Abandonment</span>
                  <span className="text-sm font-bold">32%</span>
                </div>
                <Progress value={32} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Mobile Traffic</span>
                  <span className="text-sm font-bold">45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
