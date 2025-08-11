"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, Tag, TrendingUp, Calendar, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function AdminDeals() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isAddDealOpen, setIsAddDealOpen] = useState(false)

  // Demo deals data - replace with real API calls
  const [deals, setDeals] = useState([
    {
      id: 1,
      title: "Flash Sale - Electronics",
      description: "Up to 50% off on selected electronics",
      productId: "1",
      productName: "Wireless Bluetooth Headphones",
      productImage: "/placeholder.svg?height=60&width=60",
      originalPrice: 150000,
      dealPrice: 120000,
      discount: 20,
      status: "active",
      dealType: "flash_sale",
      startDate: "2024-01-15",
      endDate: "2024-01-22",
      priority: "high",
      views: 1250,
      clicks: 89,
      conversions: 23,
      createdAt: "2024-01-10",
    },
    {
      id: 2,
      title: "Weekend Special - Fitness",
      description: "Special weekend pricing on fitness gear",
      productId: "2",
      productName: "Smart Fitness Watch",
      productImage: "/placeholder.svg?height=60&width=60",
      originalPrice: 400000,
      dealPrice: 300000,
      discount: 25,
      status: "active",
      dealType: "weekend_special",
      startDate: "2024-01-13",
      endDate: "2024-01-14",
      priority: "medium",
      views: 890,
      clicks: 67,
      conversions: 18,
      createdAt: "2024-01-08",
    },
    {
      id: 3,
      title: "Clearance Sale - Fashion",
      description: "End of season clearance on fashion items",
      productId: "3",
      productName: "Cotton T-Shirt",
      productImage: "/placeholder.svg?height=60&width=60",
      originalPrice: 50000,
      dealPrice: 37500,
      discount: 25,
      status: "scheduled",
      dealType: "clearance",
      startDate: "2024-01-20",
      endDate: "2024-01-31",
      priority: "low",
      views: 0,
      clicks: 0,
      conversions: 0,
      createdAt: "2024-01-05",
    },
    {
      id: 4,
      title: "Limited Time - Sports",
      description: "Limited time offer on sports equipment",
      productId: "4",
      productName: "Running Shoes",
      productImage: "/placeholder.svg?height=60&width=60",
      originalPrice: 180000,
      dealPrice: 135000,
      discount: 25,
      status: "expired",
      dealType: "limited_time",
      startDate: "2024-01-01",
      endDate: "2024-01-10",
      priority: "high",
      views: 2100,
      clicks: 156,
      conversions: 45,
      createdAt: "2023-12-28",
    },
  ])

  const [newDeal, setNewDeal] = useState({
    title: "",
    description: "",
    productId: "",
    dealPrice: "",
    dealType: "flash_sale",
    startDate: "",
    endDate: "",
    priority: "medium",
  })

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch =
      deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.productName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || deal.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      case "expired":
        return "bg-gray-100 text-gray-800"
      case "paused":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getDealTypeLabel = (type: string) => {
    switch (type) {
      case "flash_sale":
        return "Flash Sale"
      case "weekend_special":
        return "Weekend Special"
      case "clearance":
        return "Clearance"
      case "limited_time":
        return "Limited Time"
      case "featured":
        return "Featured Deal"
      default:
        return type
    }
  }

  const handleAddDeal = () => {
    const deal = {
      id: deals.length + 1,
      ...newDeal,
      dealPrice: Number.parseInt(newDeal.dealPrice), // Convert string to number
      productName: "Sample Product", // In real app, fetch from product ID
      productImage: "/placeholder.svg?height=60&width=60",
      originalPrice: 200000, // In real app, fetch from product
      discount: Math.round(((200000 - Number.parseInt(newDeal.dealPrice)) / 200000) * 100),
      status: "scheduled",
      views: 0,
      clicks: 0,
      conversions: 0,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setDeals([...deals, deal])
    setNewDeal({
      title: "",
      description: "",
      productId: "",
      dealPrice: "",
      dealType: "flash_sale",
      startDate: "",
      endDate: "",
      priority: "medium",
    })
    setIsAddDealOpen(false)
  }

  const deleteDeal = (id: number) => {
    setDeals(deals.filter((deal) => deal.id !== id))
  }

  const toggleDealStatus = (id: number) => {
    setDeals(
      deals.map((deal) =>
        deal.id === id ? { ...deal, status: deal.status === "active" ? "paused" : "active" } : deal,
      ),
    )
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
                <Link href="/admin/deals" className="text-sm font-medium text-primary">
                  Deals
                </Link>
                <Link href="/admin/analytics" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Analytics
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Link href="/">View Store</Link>
              </Button>
              <Button variant="ghost" size="sm">
                Admin Profile
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Special Deals Management</h1>
            <p className="text-muted-foreground">Create and manage special product deals and promotions</p>
          </div>
          <Dialog open={isAddDealOpen} onOpenChange={setIsAddDealOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Deal
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Create New Deal</DialogTitle>
                <DialogDescription>Set up a new special deal or promotion for your products.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="title" className="text-right">
                    Deal Title
                  </Label>
                  <Input
                    id="title"
                    value={newDeal.title}
                    onChange={(e) => setNewDeal({ ...newDeal, title: e.target.value })}
                    className="col-span-3"
                    placeholder="Flash Sale - Electronics"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    value={newDeal.description}
                    onChange={(e) => setNewDeal({ ...newDeal, description: e.target.value })}
                    className="col-span-3"
                    placeholder="Up to 50% off on selected electronics"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="productId" className="text-right">
                    Product ID
                  </Label>
                  <Input
                    id="productId"
                    value={newDeal.productId}
                    onChange={(e) => setNewDeal({ ...newDeal, productId: e.target.value })}
                    className="col-span-3"
                    placeholder="Enter product ID"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dealPrice" className="text-right">
                    Deal Price (MWK)
                  </Label>
                  <Input
                    id="dealPrice"
                    type="number"
                    value={newDeal.dealPrice}
                    onChange={(e) => setNewDeal({ ...newDeal, dealPrice: e.target.value })}
                    className="col-span-3"
                    placeholder="120000"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dealType" className="text-right">
                    Deal Type
                  </Label>
                  <Select
                    value={newDeal.dealType}
                    onValueChange={(value) => setNewDeal({ ...newDeal, dealType: value })}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="flash_sale">Flash Sale</SelectItem>
                      <SelectItem value="weekend_special">Weekend Special</SelectItem>
                      <SelectItem value="clearance">Clearance</SelectItem>
                      <SelectItem value="limited_time">Limited Time</SelectItem>
                      <SelectItem value="featured">Featured Deal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="priority" className="text-right">
                    Priority
                  </Label>
                  <Select
                    value={newDeal.priority}
                    onValueChange={(value) => setNewDeal({ ...newDeal, priority: value })}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="startDate" className="text-right">
                    Start Date
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newDeal.startDate}
                    onChange={(e) => setNewDeal({ ...newDeal, startDate: e.target.value })}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="endDate" className="text-right">
                    End Date
                  </Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newDeal.endDate}
                    onChange={(e) => setNewDeal({ ...newDeal, endDate: e.target.value })}
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleAddDeal}>
                  Create Deal
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
              <Tag className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{deals.filter((d) => d.status === "active").length}</div>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {deals.reduce((sum, deal) => sum + deal.views, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">All time views</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversions</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{deals.reduce((sum, deal) => sum + deal.conversions, 0)}</div>
              <p className="text-xs text-muted-foreground">Total sales from deals</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {deals.reduce((sum, deal) => sum + deal.clicks, 0) > 0
                  ? Math.round(
                      (deals.reduce((sum, deal) => sum + deal.conversions, 0) /
                        deals.reduce((sum, deal) => sum + deal.clicks, 0)) *
                        100,
                    )
                  : 0}
                %
              </div>
              <p className="text-xs text-muted-foreground">Click to purchase rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Deals Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Deal Management</CardTitle>
                <CardDescription>Manage your special deals and promotions</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search deals..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Deal</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Pricing</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDeals.map((deal) => (
                  <TableRow key={deal.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{deal.title}</p>
                        <p className="text-sm text-muted-foreground">{deal.description}</p>
                        <Badge variant="outline" className="mt-1">
                          {getDealTypeLabel(deal.dealType)}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Image
                          src={deal.productImage || "/placeholder.svg"}
                          alt={deal.productName}
                          width={40}
                          height={40}
                          className="rounded object-cover"
                        />
                        <div>
                          <p className="font-medium text-sm">{deal.productName}</p>
                          <p className="text-xs text-muted-foreground">ID: {deal.productId}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-green-600">MWK {deal.dealPrice.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground line-through">
                          MWK {deal.originalPrice.toLocaleString()}
                        </p>
                        <Badge variant="secondary" className="mt-1">
                          {deal.discount}% OFF
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>
                          <Calendar className="h-3 w-3 inline mr-1" />
                          {deal.startDate}
                        </p>
                        <p className="text-muted-foreground">to {deal.endDate}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{deal.views.toLocaleString()} views</p>
                        <p>{deal.clicks} clicks</p>
                        <p className="text-green-600">{deal.conversions} sales</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(deal.status)}>{deal.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPriorityColor(deal.priority)}>{deal.priority}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Deal
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toggleDealStatus(deal.id)}>
                            <Tag className="h-4 w-4 mr-2" />
                            {deal.status === "active" ? "Pause" : "Activate"} Deal
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600" onClick={() => deleteDeal(deal.id)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete Deal
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
