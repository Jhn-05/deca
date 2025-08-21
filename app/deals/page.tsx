"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Filter, Star, Clock, Tag, TrendingUp, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CartButton } from "@/components/cart-button"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default function DealsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("discount")

  // Demo deals data - in real app, fetch from API based on admin settings
  const deals = [
    {
      id: "1",
      title: "Flash Sale - Electronics",
      description: "Up to 50% off on selected electronics",
      name: "Wireless Bluetooth Headphones",
      price: 120000,
      originalPrice: 150000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 128,
      category: "Electronics",
      discount: 20,
      dealType: "flash_sale",
      priority: "high",
      endDate: "2024-01-22",
      timeLeft: "2 days left",
      badge: "Flash Sale",
      inStock: true,
      views: 1250,
      isHot: true,
    },
    {
      id: "2",
      title: "Weekend Special - Fitness",
      description: "Special weekend pricing on fitness gear",
      name: "Smart Fitness Watch",
      price: 300000,
      originalPrice: 400000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 89,
      category: "Electronics",
      discount: 25,
      dealType: "weekend_special",
      priority: "medium",
      endDate: "2024-01-14",
      timeLeft: "1 day left",
      badge: "Weekend Deal",
      inStock: true,
      views: 890,
      isHot: true,
    },
    {
      id: "4",
      title: "Limited Time - Sports",
      description: "Limited time offer on sports equipment",
      name: "Running Shoes",
      price: 135000,
      originalPrice: 180000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 67,
      category: "Footwear",
      discount: 25,
      dealType: "limited_time",
      priority: "high",
      endDate: "2024-01-25",
      timeLeft: "5 days left",
      badge: "Limited Time",
      inStock: true,
      views: 2100,
      isHot: false,
    },
    {
      id: "5",
      title: "Featured Deal - Tech",
      description: "Featured technology deal of the week",
      name: "Portable Phone Charger",
      price: 36000,
      originalPrice: 45000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.2,
      reviews: 156,
      category: "Electronics",
      discount: 20,
      dealType: "featured",
      priority: "medium",
      endDate: "2024-01-28",
      timeLeft: "1 week left",
      badge: "Featured",
      inStock: true,
      views: 756,
      isHot: false,
    },
    {
      id: "6",
      title: "Clearance Sale - Gaming",
      description: "End of season clearance on gaming accessories",
      name: "Wireless Gaming Mouse",
      price: 72000,
      originalPrice: 120000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 234,
      category: "Electronics",
      discount: 40,
      dealType: "clearance",
      priority: "low",
      endDate: "2024-01-31",
      timeLeft: "2 weeks left",
      badge: "Clearance",
      inStock: true,
      views: 445,
      isHot: false,
    },
    {
      id: "7",
      title: "Home Special - Kitchen",
      description: "Special pricing on kitchen appliances",
      name: "Coffee Maker",
      price: 180000,
      originalPrice: 225000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 78,
      category: "Home",
      discount: 20,
      dealType: "featured",
      priority: "medium",
      endDate: "2024-01-26",
      timeLeft: "4 days left",
      badge: "Home Deal",
      inStock: true,
      views: 623,
      isHot: false,
    },
  ]

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "Electronics", label: "Electronics" },
    { value: "Footwear", label: "Footwear" },
    { value: "Home", label: "Home & Garden" },
    { value: "Sports", label: "Sports & Fitness" },
  ]

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch =
      deal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || deal.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedDeals = [...filteredDeals].sort((a, b) => {
    switch (sortBy) {
      case "discount":
        return b.discount - a.discount
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "popularity":
        return b.views - a.views
      case "ending-soon":
        return new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
      default:
        return 0
    }
  })

  const getBadgeColor = (dealType: string) => {
    switch (dealType) {
      case "flash_sale":
        return "bg-red-500 hover:bg-red-600"
      case "weekend_special":
        return "bg-purple-500 hover:bg-purple-600"
      case "limited_time":
        return "bg-orange-500 hover:bg-orange-600"
      case "featured":
        return "bg-blue-500 hover:bg-blue-600"
      case "clearance":
        return "bg-green-500 hover:bg-green-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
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
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/categories" className="text-sm font-medium hover:text-primary">
                Categories
              </Link>
              <Link href="/deals" className="text-sm font-medium text-primary">
                Deals
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <CartButton />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">🔥 Special Deals & Offers</h1>
              <p className="text-xl opacity-90">Discover amazing discounts on trending products • Save up to 50% off</p>
              <div className="flex items-center mt-4 space-x-4">
                <Badge className="bg-white text-red-500 hover:bg-gray-100">
                  <Zap className="h-4 w-4 mr-1" />
                  Flash Sales
                </Badge>
                <Badge className="bg-white text-red-500 hover:bg-gray-100">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Trending Now
                </Badge>
                <Badge className="bg-white text-red-500 hover:bg-gray-100">
                  <Clock className="h-4 w-4 mr-1" />
                  Limited Time
                </Badge>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="text-6xl">🎯</div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <div className="text-2xl font-bold text-red-500">{sortedDeals.length}</div>
              <div className="text-sm text-muted-foreground">Active Deals</div>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <div className="text-2xl font-bold text-green-500">
                {Math.max(...sortedDeals.map((d) => d.discount))}%
              </div>
              <div className="text-sm text-muted-foreground">Max Discount</div>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <div className="text-2xl font-bold text-blue-500">{sortedDeals.filter((d) => d.isHot).length}</div>
              <div className="text-sm text-muted-foreground">Hot Deals</div>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="p-0">
              <div className="text-2xl font-bold text-purple-500">24h</div>
              <div className="text-sm text-muted-foreground">Flash Sales</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search deals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="discount">Highest Discount</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="popularity">Most Popular</SelectItem>
                <SelectItem value="ending-soon">Ending Soon</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Deals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedDeals.map((deal) => (
            <Card
              key={deal.id}
              className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-red-200"
            >
              <CardContent className="p-0">
                <div className="relative">
                  <Link href={`/product/${deal.id}`}>
                    <Image
                      src={deal.image || "/placeholder.svg"}
                      alt={deal.name}
                      width={300}
                      height={300}
                      className="w-full h-48 object-cover rounded-t-lg cursor-pointer"
                    />
                  </Link>

                  {/* Deal Badge */}
                  <Badge className={`absolute top-2 left-2 ${getBadgeColor(deal.dealType)}`}>{deal.badge}</Badge>

                  {/* Discount Badge */}
                  <Badge className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-lg font-bold">
                    -{deal.discount}%
                  </Badge>

                  {/* Hot Deal Indicator */}
                  {deal.isHot && (
                    <div className="absolute top-12 right-2">
                      <Badge className="bg-orange-500 hover:bg-orange-600 animate-pulse">🔥 HOT</Badge>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <Link href={`/product/${deal.id}`}>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary cursor-pointer">
                      {deal.name}
                    </h3>
                  </Link>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{deal.description}</p>

                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(deal.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({deal.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xl font-bold text-red-600">MWK {deal.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        MWK {deal.originalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Time Left */}
                  <div className="flex items-center mb-4 text-sm text-orange-600">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="font-medium">{deal.timeLeft}</span>
                  </div>

                  <AddToCartButton
                    product={{
                      id: deal.id,
                      name: deal.name,
                      price: deal.price,
                      image: deal.image,
                      category: deal.category,
                      inStock: deal.inStock,
                    }}
                    className="w-full bg-red-500 hover:bg-red-600"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {sortedDeals.length === 0 && (
          <div className="text-center py-12">
            <Tag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No deals found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your search terms or filters</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setSortBy("discount")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Don&apos;t Miss Out!</h2>
          <p className="text-lg opacity-90 mb-4">New deals are added daily. Check back often for the latest offers.</p>
          <Button variant="secondary" size="lg">
            <Link href="/products">Browse All Products</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
