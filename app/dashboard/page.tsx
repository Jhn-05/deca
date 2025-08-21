"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Search,
  ShoppingCart,
  User,
  Settings,
  Package,
  CreditCard,
  Heart,
  MapPin,
  LogOut,
  Edit,
  Plus,
  Eye,
  Trash2,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Star,
  Building,
  Smartphone,
  Lock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [emailMarketing, setEmailMarketing] = useState(false)

  // Mock user data
  const [userData, setUserData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@gmail.com",
    phone: "+265 991 234 567",
    avatar: "/placeholder.svg?height=100&width=100",
    joinDate: "January 2024",
    totalOrders: 12,
    totalSpent: "MWK 450,000",
    membershipLevel: "Gold",
  })

  // Mock seller data
  const [sellerData, setSellerData] = useState({
    storeName: "John's Electronics",
    storeDescription: "Quality electronics and gadgets at affordable prices",
    totalProducts: 8,
    totalSales: "MWK 125,000",
    rating: 4.8,
    reviews: 24,
    isVerified: true,
  })

  // Mock products for seller
  const [sellerProducts] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: "MWK 45,000",
      stock: 15,
      sold: 8,
      image: "/placeholder.svg?height=80&width=80",
      status: "active",
    },
    {
      id: 2,
      name: "Smartphone Case",
      price: "MWK 7,500",
      stock: 25,
      sold: 12,
      image: "/placeholder.svg?height=80&width=80",
      status: "active",
    },
    {
      id: 3,
      name: "USB Cable",
      price: "MWK 3,000",
      stock: 0,
      sold: 5,
      image: "/placeholder.svg?height=80&width=80",
      status: "out_of_stock",
    },
  ])

  // Mock recent orders
  const [recentOrders] = useState([
    {
      id: "ORD-001",
      date: "2024-01-15",
      total: "MWK 67,500",
      status: "delivered",
      items: 3,
    },
    {
      id: "ORD-002",
      date: "2024-01-10",
      total: "MWK 22,500",
      status: "shipped",
      items: 1,
    },
    {
      id: "ORD-003",
      date: "2024-01-05",
      total: "MWK 15,000",
      status: "processing",
      items: 2,
    },
  ])

  // Mock payment methods
  const [paymentMethods] = useState([
    {
      id: 1,
      type: "mobile_money",
      provider: "Airtel Money",
      number: "+265 991 234 567",
      isDefault: true,
    },
    {
      id: 2,
      type: "mobile_money",
      provider: "TNM Mpamba",
      number: "+265 881 234 567",
      isDefault: false,
    },
    {
      id: 3,
      type: "bank_transfer",
      provider: "Standard Bank",
      accountNumber: "****1234",
      isDefault: false,
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "shipped":
        return "bg-blue-100 text-blue-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "active":
        return "bg-green-100 text-green-800"
      case "out_of_stock":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleLogout = () => {
    // Handle logout logic
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-primary">
              ShopHub
            </Link>

            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Input placeholder="Search for products..." className="pr-12" />
                <Button size="sm" className="absolute right-1 top-1 h-8">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5 mr-2" />
                <span className="hidden md:inline">Cart</span>
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  2
                </Badge>
              </Button>

              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.firstName} />
                  <AvatarFallback>
                    {userData.firstName[0]}
                    {userData.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline text-sm font-medium">
                  {userData.firstName} {userData.lastName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader className="text-center">
                <Avatar className="h-20 w-20 mx-auto mb-4">
                  <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.firstName} />
                  <AvatarFallback className="text-lg">
                    {userData.firstName[0]}
                    {userData.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg">
                  {userData.firstName} {userData.lastName}
                </CardTitle>
                <CardDescription>
                  <Badge variant="secondary" className="mb-2">
                    {userData.membershipLevel} Member
                  </Badge>
                  <p className="text-sm">Member since {userData.joinDate}</p>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <nav className="space-y-2">
                  <Button
                    variant={activeTab === "overview" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("overview")}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Overview
                  </Button>
                  <Button
                    variant={activeTab === "orders" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("orders")}
                  >
                    <Package className="h-4 w-4 mr-2" />
                    My Orders
                  </Button>
                  <Button
                    variant={activeTab === "seller" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("seller")}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Seller Dashboard
                  </Button>
                  <Button
                    variant={activeTab === "payments" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("payments")}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Payment Methods
                  </Button>
                  <Button
                    variant={activeTab === "wishlist" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("wishlist")}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </Button>
                  <Button
                    variant={activeTab === "addresses" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("addresses")}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Addresses
                  </Button>
                  <Button
                    variant={activeTab === "settings" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("settings")}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                  <Separator className="my-4" />
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Welcome back, {userData.firstName}!</h1>
                  <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your account today.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                      <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userData.totalOrders}</div>
                      <p className="text-xs text-muted-foreground">+2 from last month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userData.totalSpent}</div>
                      <p className="text-xs text-muted-foreground">+15% from last month</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Seller Revenue</CardTitle>
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{sellerData.totalSales}</div>
                      <p className="text-xs text-muted-foreground">+8% from last month</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Orders</CardTitle>
                      <CardDescription>Your latest purchase activity</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentOrders.slice(0, 3).map((order) => (
                          <div key={order.id} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-muted-foreground">{order.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium">{order.total}</p>
                              <Badge className={getStatusColor(order.status)} variant="secondary">
                                {order.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-4 bg-transparent"
                        onClick={() => setActiveTab("orders")}
                      >
                        View All Orders
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Seller Performance</CardTitle>
                      <CardDescription>Your store statistics</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Store Rating</span>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="font-medium">{sellerData.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Total Products</span>
                          <span className="font-medium">{sellerData.totalProducts}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Reviews</span>
                          <span className="font-medium">{sellerData.reviews}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Verification Status</span>
                          <Badge variant={sellerData.isVerified ? "default" : "secondary"}>
                            {sellerData.isVerified ? "Verified" : "Pending"}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-4 bg-transparent"
                        onClick={() => setActiveTab("seller")}
                      >
                        Manage Store
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">My Orders</h1>
                  <p className="text-muted-foreground">Track and manage your purchase history</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Order History</CardTitle>
                    <CardDescription>All your orders from ShopHub</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="font-semibold">{order.id}</h3>
                              <p className="text-sm text-muted-foreground">Ordered on {order.date}</p>
                            </div>
                            <Badge className={getStatusColor(order.status)} variant="secondary">
                              {order.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm">{order.items} items</p>
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold">{order.total}</span>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Seller Dashboard Tab */}
            {activeTab === "seller" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Seller Dashboard</h1>
                    <p className="text-muted-foreground">Manage your store and products</p>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </div>

                {/* Store Info */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{sellerData.storeName}</CardTitle>
                        <CardDescription>{sellerData.storeDescription}</CardDescription>
                      </div>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Store
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold">{sellerData.totalProducts}</p>
                        <p className="text-sm text-muted-foreground">Products</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold">{sellerData.totalSales}</p>
                        <p className="text-sm text-muted-foreground">Total Sales</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold">{sellerData.rating}</p>
                        <p className="text-sm text-muted-foreground">Rating</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold">{sellerData.reviews}</p>
                        <p className="text-sm text-muted-foreground">Reviews</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Products */}
                <Card>
                  <CardHeader>
                    <CardTitle>My Products</CardTitle>
                    <CardDescription>Manage your product listings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sellerProducts.map((product) => (
                        <div key={product.id} className="flex items-center space-x-4 border rounded-lg p-4">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            width={64}
                            height={64}
                            className="h-16 w-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold">{product.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              Stock: {product.stock} | Sold: {product.sold}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{product.price}</p>
                            <Badge className={getStatusColor(product.status)} variant="secondary">
                              {product.status.replace("_", " ")}
                            </Badge>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Payment Methods Tab */}
            {activeTab === "payments" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Payment Methods</h1>
                    <p className="text-muted-foreground">Manage your payment options for faster checkout</p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Payment Method
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Payment Method</DialogTitle>
                        <DialogDescription>Choose your preferred payment method for purchases</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="paymentType">Payment Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select payment type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mobile_money">Mobile Money</SelectItem>
                              <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="provider">Provider</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select provider" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="airtel">Airtel Money</SelectItem>
                              <SelectItem value="tnm">TNM Mpamba</SelectItem>
                              <SelectItem value="standard">Standard Bank</SelectItem>
                              <SelectItem value="nbs">NBS Bank</SelectItem>
                              <SelectItem value="fdh">FDH Bank</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="accountNumber">Account Number/Phone</Label>
                          <Input placeholder="Enter account number or phone number" />
                        </div>
                        <Button className="w-full">Add Payment Method</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="grid gap-4">
                  {paymentMethods.map((method) => (
                    <Card key={method.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              {method.type === "mobile_money" ? (
                                <Smartphone className="h-6 w-6 text-primary" />
                              ) : (
                                <Building className="h-6 w-6 text-primary" />
                              )}
                            </div>
                            <div>
                              <h3 className="font-semibold">{method.provider}</h3>
                              <p className="text-sm text-muted-foreground">
                                {method.type === "mobile_money"
                                  ? method.number
                                  : `Account ending in ${method.accountNumber}`}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {method.isDefault && <Badge variant="default">Default</Badge>}
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Payment Options Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Available Payment Options</CardTitle>
                    <CardDescription>Choose from various payment methods available in Malawi</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Smartphone className="h-5 w-5 mr-2 text-blue-600" />
                          Mobile Money
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span>Airtel Money</span>
                            <Badge variant="secondary">Instant</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>TNM Mpamba</span>
                            <Badge variant="secondary">Instant</Badge>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Building className="h-5 w-5 mr-2 text-green-600" />
                          Bank Transfer
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span>Standard Bank</span>
                            <Badge variant="outline">1-2 days</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>NBS Bank</span>
                            <Badge variant="outline">1-2 days</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>FDH Bank</span>
                            <Badge variant="outline">1-2 days</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === "wishlist" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
                  <p className="text-muted-foreground">Save items you love for later</p>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-12">
                      <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
                      <p className="text-muted-foreground mb-4">Start adding items you love to your wishlist</p>
                      <Button asChild>
                        <Link href="/products">Browse Products</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Delivery Addresses</h1>
                    <p className="text-muted-foreground">Manage your delivery locations</p>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Address
                  </Button>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-12">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No addresses saved</h3>
                      <p className="text-muted-foreground mb-4">Add your delivery addresses for faster checkout</p>
                      <Button>Add Your First Address</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
                  <p className="text-muted-foreground">Manage your account preferences and security</p>
                </div>

                {/* Profile Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your personal information</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={userData.firstName}
                            onChange={(e) => setUserData({ ...userData, firstName: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={userData.lastName}
                            onChange={(e) => setUserData({ ...userData, lastName: e.target.value })}
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={userData.email}
                          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={userData.phone}
                          onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                        />
                      </div>
                      <Button>Save Changes</Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Choose what notifications you want to receive</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="notifications">Order Updates</Label>
                          <p className="text-sm text-muted-foreground">Get notified about your order status</p>
                        </div>
                        <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="marketing">Marketing Emails</Label>
                          <p className="text-sm text-muted-foreground">Receive promotional offers and deals</p>
                        </div>
                        <Switch id="marketing" checked={emailMarketing} onCheckedChange={setEmailMarketing} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Security Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>Manage your account security</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Lock className="h-4 w-4 mr-2" />
                        Change Password
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Smartphone className="h-4 w-4 mr-2" />
                        Two-Factor Authentication
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-red-600 hover:text-red-700 bg-transparent"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Account
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
