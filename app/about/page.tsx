"use client"
import Link from "next/link"
import { ArrowLeft, Target, Heart, Shield, Globe, Users, Zap, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-green-600">
                ShopHub
              </Link>
            </div>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">🌍 About Us</h1>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We are one of the very first dedicated digital hubs in Malawi where sellers from every corner of the
              country can showcase their products to a wider, previously unreachable market. Our platform is designed to
              break the barriers that limit small businesses, communities, and individuals from growing online.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our mission is simple: to empower Malawian sellers with the tools, visibility, and payment systems they
              need to succeed in the modern marketplace. We make selling easier, faster, and more accessible for
              everyone — from rural entrepreneurs to creative communities like anime fans and collectors.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Started */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why We Started</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We noticed a big gap in how people buy and sell locally. Many rely on WhatsApp statuses, limited group
              chats, or endless TikTok comment sections just to ask about prices. These methods are frustrating,
              time-consuming, and restrict sellers to very small audiences.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our platform solves this by giving sellers a permanent digital space where they can:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600 font-semibold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Clear Pricing</h3>
                      <p className="text-gray-600">Post products with prices clearly visible.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-semibold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Stock Management</h3>
                      <p className="text-gray-600">Manage stock (mark as "out of stock" without losing customers).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-600 font-semibold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Wider Reach</h3>
                      <p className="text-gray-600">Reach a wider audience without being limited by chat group sizes.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-600 font-semibold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Professional Presence</h3>
                      <p className="text-gray-600">Build a professional online presence for your business.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Makes Us Different</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Lower Fees</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Our charges are kept low so sellers keep more of what they earn.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Easy Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sellers can quickly upload products and manage them without technical skills.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Local Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  With PayChangu and other local integrations, anyone can buy and sell without struggling with
                  international systems.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <CardTitle>Community Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Beyond business, we also provide a home for niche groups like the anime community who want a space to
                  sell and connect.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Looking Ahead */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Looking Ahead</h2>
            <p className="text-lg text-gray-600 mb-8">
              This is just the beginning. Right now, sellers can receive payments directly through our platform. Soon,
              we'll introduce updates that bring:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Target className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>New Payment Styles</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">More flexibility and security for all transactions.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Mobile App Expansion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">So sellers and buyers can connect anywhere, anytime.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Advanced Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">To help sellers grow faster and reach more customers.</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <CardTitle>Community Features</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Enhanced tools for niche communities to connect and trade.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            We believe Malawi deserves a digital marketplace that is built for us, by us — and this is that vision
            becoming reality.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">For Buyers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/products" className="hover:text-white">
                    Browse Products
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="hover:text-white">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link href="/deals" className="hover:text-white">
                    Special Deals
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">FAQ</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/faq" className="hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/policy" className="hover:text-white">
                    Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Sellers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/supplier/signup" className="hover:text-white">
                    Start Selling
                  </Link>
                </li>
                <li>
                  <Link href="/supplier/signin" className="hover:text-white">
                    Seller Portal
                  </Link>
                </li>
                <li>
                  <Link href="/seller-guide" className="hover:text-white">
                    Seller Guide
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/report" className="hover:text-white">
                    Report
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ShopHub Malawi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
