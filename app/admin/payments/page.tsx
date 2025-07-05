"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  MoreHorizontal,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Building2,
  Smartphone,
  CreditCard,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminPayments() {
  const [payments, setPayments] = useState([
    {
      id: "PAY-001",
      orderId: "ORD-2024-001",
      customer: "John Doe",
      amount: 453600,
      method: "Airtel Money",
      status: "completed",
      date: "2024-01-15",
      reference: "AM240115123456789",
      verifiedBy: "System",
    },
    {
      id: "PAY-002",
      orderId: "ORD-2024-002",
      customer: "Jane Smith",
      amount: 180000,
      method: "TNM Mpamba",
      status: "completed",
      date: "2024-01-20",
      reference: "MP240120987654321",
      verifiedBy: "System",
    },
    {
      id: "PAY-003",
      orderId: "ORD-2024-003",
      customer: "Mike Johnson",
      amount: 240000,
      method: "Standard Bank Transfer",
      status: "pending",
      date: "2024-01-18",
      reference: "SB240118456789123",
      verifiedBy: null,
    },
    {
      id: "PAY-004",
      orderId: "ORD-2024-004",
      customer: "Sarah Wilson",
      amount: 165000,
      method: "FDH Bank Transfer",
      status: "completed",
      date: "2024-01-16",
      reference: "FDH240116789456123",
      verifiedBy: "Admin",
    },
    {
      id: "PAY-005",
      orderId: "ORD-2024-005",
      customer: "Tom Brown",
      amount: 90000,
      method: "NBS Bank Transfer",
      status: "failed",
      date: "2024-01-14",
      reference: "NBS240114123789456",
      verifiedBy: null,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.method.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "failed":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getPaymentIcon = (method: string) => {
    if (method.includes("Airtel") || method.includes("Mpamba")) {
      return <Smartphone className="h-4 w-4" />
    }
    if (method.includes("Bank") || method.includes("Transfer")) {
      return <Building2 className="h-4 w-4" />
    }
    return <CreditCard className="h-4 w-4" />
  }

  const updatePaymentStatus = (paymentId: string, newStatus: string) => {
    setPayments(
      payments.map((payment) =>
        payment.id === paymentId
          ? { ...payment, status: newStatus, verifiedBy: newStatus === "completed" ? "Admin" : null }
          : payment,
      ),
    )
  }

  const paymentStats = {
    total: payments.length,
    completed: payments.filter((p) => p.status === "completed").length,
    pending: payments.filter((p) => p.status === "pending").length,
    failed: payments.filter((p) => p.status === "failed").length,
    totalAmount: payments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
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
                <Link href="/admin/deals" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Deals
                </Link>
                <Link href="/admin/products" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Products
                </Link>
                <Link href="/admin/orders" className="text-sm font-medium text-muted-foreground hover:text-primary">
                  Orders
                </Link>
                <Link href="/admin/payments" className="text-sm font-medium text-primary">
                  Payments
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Payment Management</h1>
            <p className="text-muted-foreground">Monitor and verify customer payments</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Payments</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{paymentStats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{paymentStats.completed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{paymentStats.pending}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Failed</CardTitle>
              <XCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{paymentStats.failed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <Building2 className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">MWK {paymentStats.totalAmount.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Payment Transactions</CardTitle>
                <CardDescription>Monitor and verify customer payments</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search payments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.id}</TableCell>
                    <TableCell>
                      <Link href={`/admin/orders/${payment.orderId}`} className="text-blue-600 hover:underline">
                        {payment.orderId}
                      </Link>
                    </TableCell>
                    <TableCell>{payment.customer}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getPaymentIcon(payment.method)}
                        <span className="text-sm">{payment.method}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">MWK {payment.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(payment.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(payment.status)}
                          {payment.status}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <Dialog>
                            <DialogTrigger asChild>
                              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Payment Details - {payment.id}</DialogTitle>
                                <DialogDescription>Complete payment transaction information</DialogDescription>
                              </DialogHeader>
                              <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Payment Information</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Payment ID:</span>
                                        <span className="font-mono">{payment.id}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Order ID:</span>
                                        <span className="font-mono">{payment.orderId}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Method:</span>
                                        <span>{payment.method}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Reference:</span>
                                        <span className="font-mono">{payment.reference}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2">Transaction Details</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Amount:</span>
                                        <span className="font-semibold">MWK {payment.amount.toLocaleString()}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Date:</span>
                                        <span>{payment.date}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Status:</span>
                                        <Badge className={getStatusColor(payment.status)}>{payment.status}</Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-muted-foreground">Verified By:</span>
                                        <span>{payment.verifiedBy || "Not verified"}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                {payment.status === "pending" && (
                                  <div className="mt-4">
                                    <h4 className="font-semibold mb-2">Verify Payment</h4>
                                    <div className="flex space-x-2">
                                      <Button size="sm" onClick={() => updatePaymentStatus(payment.id, "completed")}>
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        Approve Payment
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="destructive"
                                        onClick={() => updatePaymentStatus(payment.id, "failed")}
                                      >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Reject Payment
                                      </Button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                          {payment.status === "pending" && (
                            <>
                              <DropdownMenuItem onClick={() => updatePaymentStatus(payment.id, "completed")}>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve Payment
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => updatePaymentStatus(payment.id, "failed")}>
                                <XCircle className="h-4 w-4 mr-2" />
                                Reject Payment
                              </DropdownMenuItem>
                            </>
                          )}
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
