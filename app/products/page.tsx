"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Filter, Star, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CartButton } from "@/components/cart-button"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const products = [
    {
      id: "1",
      name: "Wireless Bluetooth Headphones",
      price: 120000,
      originalPrice: 150000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 128,
      category: "Electronics",
      inStock: true,
      badge: "Best Seller",
    },
    {
      id: "2",
      name: "Smart Fitness Watch",
      price: 300000,
      originalPrice: 400000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 89,
      category: "Electronics",
      inStock: true,
      badge: "20% Off",
    },
    {
      id: "3",
      name: "Cotton T-Shirt",
      price: 37500,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.3,
      reviews: 45,
      category: "Clothing",
      inStock: true,
    },
    {
      id: "4",
      name: "Running Shoes",
      price: 135000,
      originalPrice: 180000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 67,
      category: "Footwear",
      inStock: true,
      badge: "25% Off",
    },
    {
      id: "5",
      name: "Portable Phone Charger",
      price: 45000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.2,
      reviews: 156,
      category: "Electronics",
      inStock: true,
    },
    {
      id: "6",
      name: "Wireless Gaming Mouse",
      price: 90000,
      originalPrice: 120000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 234,
      category: "Electronics",
      inStock: false,
      badge: "Out of Stock",
    },
    {
      id: "7",
      name: "Coffee Maker",
      price: 225000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 78,
      category: "Home",
      inStock: true,
    },
    {
      id: "8",
      name: "Yoga Mat",
      price: 67500,
      originalPrice: 90000,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 92,
      category: "Sports",
      inStock: true,
      badge: "25% Off",
    },
  ]

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "Electronics", label: "Electronics" },
    { value: "Clothing", label: "Clothing" },
    { value: "Footwear", label: "Footwear" },
    { value: "Home", label: "Home & Garden" },
    { value: "Sports", label: "Sports & Fitness" },
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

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
              <Link href="/deals" className="text-sm font-medium hover:text-primary">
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
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">All Products</h1>
          <p className="text-muted-foreground">
            Discover our complete collection • {sortedProducts.length} products found
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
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
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <Link href={`/product/${product.id}`}>
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full h-48 object-cover rounded-t-lg cursor-pointer"
                      />
                    </Link>
                    {product.badge && (
                      <Badge
                        className={`absolute top-2 left-2 ${
                          product.badge === "Out of Stock"
                            ? "bg-gray-500 hover:bg-gray-600"
                            : "bg-red-500 hover:bg-red-600"
                        }`}
                      >
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary cursor-pointer">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-xl font-bold text-primary">MWK {product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through ml-2">
                            MWK {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <AddToCartButton product={product} className="w-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="relative w-full md:w-48 h-48 flex-shrink-0">
                      <Link href={`/product/${product.id}`}>
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={200}
                          height={200}
                          className="w-full h-full object-cover rounded-lg cursor-pointer"
                        />
                      </Link>
                      {product.badge && (
                        <Badge
                          className={`absolute top-2 left-2 ${
                            product.badge === "Out of Stock"
                              ? "bg-gray-500 hover:bg-gray-600"
                              : "bg-red-500 hover:bg-red-600"
                          }`}
                        >
                          {product.badge}
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1">
                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-semibold text-xl mb-2 hover:text-primary cursor-pointer">{product.name}</h3>
                      </Link>
                      <div className="flex items-center mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">
                          {product.rating} ({product.reviews} reviews)
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-primary">MWK {product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-lg text-gray-500 line-through ml-3">
                              MWK {product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <AddToCartButton product={product} className="w-40" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your search terms or filters</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setSortBy("featured")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
