import Link from "next/link"
import { Package, ShoppingCart, Users, DollarSign, TrendingUp, TrendingDown, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "MWK 67,847,835",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Total Orders",
      value: "2,350",
      change: "+15.3%",
      trend: "up",
      icon: ShoppingCart,
    },
    {
      title: "Total Products",
      value: "1,234",
      change: "+5.2%",
      trend: "up",
      icon: Package,
    },
    {
      title: "Active Users",
      value: "8,429",
      change: "-2.1%",
      trend: "down",
      icon: Users,
    },
  ]

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      email: "john@example.com",
      total: 299.99,
      status: "completed",
      date: "2024-01-15",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      email: "jane@example.com",
      total: 159.99,
      status: "processing",
      date: "2024-01-15",
    },
    {
      id: "ORD-003",
      customer: "Mike Johnson",
      email: "mike@example.com",
      total: 89.99,
      status: "shipped",
      date: "2024-01-14",
    },
    {
      id: "ORD-004",
      customer: "Sarah Wilson",
      email: "sarah@example.com",
      total: 199.99,
      status: "pending",
      date: "2024-01-14",
    },
    {
      id: "ORD-005",
      customer: "Tom Brown",
      email: "tom@example.com",
      total: 79.99,
      status: "cancelled",
      date: "2024-01-13",
    },
  ]

  const topProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      sales: 234,
      revenue: 18672.66 * 1500,
      stock: 45,
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      sales: 189,
      revenue: 37791.11 * 1500,
      stock: 23,
    },
    {
      id: 3,
      name: "Portable Phone Charger",
      sales: 156,
      revenue: 4676.44 * 1500,
      stock: 78,
    },
    {
      id: 4,
      name: "Wireless Gaming Mouse",
      sales: 134,
      revenue: 8032.66 * 1500,
      stock: 12,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
                <Link href="/admin" className="text-sm font-medium text-primary">
                  Dashboard
                </Link>
                <Link href="/admin/deals" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Deals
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
                <Link href="/admin/analytics" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Analytics
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                Admin Profile
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening with your store.</p>
        </div>

        {/* Stats Cards */}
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
                  <span className="ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest orders from your customers</CardDescription>
                </div>
                <Link href="/admin/orders">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{order.id}</span>
                        <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">MWK {order.total.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{order.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Top Products</CardTitle>
                  <CardDescription>Best performing products this month</CardDescription>
                </div>
                <Link href="/admin/products">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium line-clamp-1">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sales} sales</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">MWK {product.revenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">
                        Stock:{" "}
                        {product.stock < 20 ? <span className="text-red-500">{product.stock}</span> : product.stock}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
