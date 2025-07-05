"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Lock,
  MapPin,
  ShoppingCart,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Shield,
  Clock,
  Edit,
  Save,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

export default function AccountPage() {
  const { user, isAuthenticated, signIn, signOut } = useAuth()
  const { getTotalItems, getTotalPrice } = useCart()
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Authentication states
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [passwordStrength, setPasswordStrength] = useState(0)

  // Account management states
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState("profile")

  // Form data
  const [authFormData, setAuthFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    agreeToTerms: false,
    subscribeNewsletter: true,
  })

  const [profileData, setProfileData] = useState({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ")[1] || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  })

  const redirectUrl = searchParams.get("redirect") || "/"
  const message = searchParams.get("message")
  const cartItems = getTotalItems()
  const cartTotal = getTotalPrice()

  useEffect(() => {
    if (user) {
      setProfileData({
        firstName: user.name?.split(" ")[0] || "",
        lastName: user.name?.split(" ")[1] || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
      })
    }
  }, [user])

  const calculatePasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[a-z]/.test(password)) strength += 25
    if (/[0-9]/.test(password)) strength += 25
    return strength
  }

  const handleAuthInputChange = (field: string, value: string | boolean) => {
    setAuthFormData((prev) => ({ ...prev, [field]: value }))
    if (field === "password" && typeof value === "string") {
      setPasswordStrength(calculatePasswordStrength(value))
    }
    if (error) setError("")
  }

  const handleProfileInputChange = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }))
  }

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return "Weak"
    if (passwordStrength < 50) return "Fair"
    if (passwordStrength < 75) return "Good"
    return "Strong"
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return "bg-red-500"
    if (passwordStrength < 50) return "bg-orange-500"
    if (passwordStrength < 75) return "bg-yellow-500"
    return "bg-green-500"
  }

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (isLogin) {
        // Sign in logic
        const success = await signIn(authFormData.email, authFormData.password)
        if (success) {
          toast({
            title: "Welcome back!",
            description: "You have been successfully signed in.",
          })
          if (redirectUrl !== "/account") {
            router.push(redirectUrl)
          }
        } else {
          setError("Invalid email or password. Please try again.")
        }
      } else {
        // Sign up logic
        if (!authFormData.firstName || !authFormData.lastName || !authFormData.email || !authFormData.password) {
          setError("Please fill in all required fields")
          setIsLoading(false)
          return
        }

        if (authFormData.password !== authFormData.confirmPassword) {
          setError("Passwords do not match")
          setIsLoading(false)
          return
        }

        if (authFormData.password.length < 8) {
          setError("Password must be at least 8 characters long")
          setIsLoading(false)
          return
        }

        if (!authFormData.agreeToTerms) {
          setError("Please agree to the Terms of Service and Privacy Policy")
          setIsLoading(false)
          return
        }

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Auto-login after successful registration
        const success = await signIn(authFormData.email, authFormData.password)
        if (success) {
          toast({
            title: "Account created successfully!",
            description: "Welcome to ShopHub. You are now signed in.",
          })
          if (redirectUrl !== "/account") {
            router.push(redirectUrl)
          }
        } else {
          setError("Registration failed. Please try again.")
        }
      }
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "Profile updated!",
        description: "Your account information has been successfully updated.",
      })
      setIsEditing(false)
    } catch (err) {
      toast({
        title: "Update failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = () => {
    signOut()
    toast({
      title: "Signed out",
      description: "You have been successfully signed out.",
    })
    router.push("/")
  }

  const handleSocialAuth = (provider: string) => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: `${provider} authentication`,
        description: `${provider} login will be available soon.`,
      })
    }, 1000)
  }

  // If user is authenticated, show account management
  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="text-2xl font-bold text-primary">
                ShopHub
              </Link>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Welcome Section */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <User className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground text-lg">Manage your account settings and preferences</p>
            </div>

            {/* Account Management Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6 mt-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Personal Information</CardTitle>
                      <CardDescription>Update your personal details and contact information</CardDescription>
                    </div>
                    {!isEditing ? (
                      <Button variant="outline" onClick={() => setIsEditing(true)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    ) : (
                      <div className="flex space-x-2">
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="profileFirstName">First Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="profileFirstName"
                              value={profileData.firstName}
                              onChange={(e) => handleProfileInputChange("firstName", e.target.value)}
                              className="pl-10"
                              disabled={!isEditing}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="profileLastName">Last Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="profileLastName"
                              value={profileData.lastName}
                              onChange={(e) => handleProfileInputChange("lastName", e.target.value)}
                              className="pl-10"
                              disabled={!isEditing}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="profileEmail">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="profileEmail"
                            type="email"
                            value={profileData.email}
                            onChange={(e) => handleProfileInputChange("email", e.target.value)}
                            className="pl-10"
                            disabled={!isEditing}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="profilePhone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="profilePhone"
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => handleProfileInputChange("phone", e.target.value)}
                            className="pl-10"
                            disabled={!isEditing}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="profileAddress">Address</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="profileAddress"
                            value={profileData.address}
                            onChange={(e) => handleProfileInputChange("address", e.target.value)}
                            className="pl-10"
                            disabled={!isEditing}
                          />
                        </div>
                      </div>

                      {isEditing && (
                        <Button type="submit" disabled={isLoading}>
                          {isLoading ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                              Updating...
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </Button>
                      )}
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Password & Security</CardTitle>
                    <CardDescription>Manage your password and security settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium">Password</p>
                          <p className="text-sm text-muted-foreground">Last updated 30 days ago</p>
                        </div>
                      </div>
                      <Button variant="outline">Change Password</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                      </div>
                      <Button variant="outline">Enable 2FA</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Choose how you want to receive notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive order updates via email</p>
                      </div>
                      <Checkbox defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">SMS Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive delivery updates via SMS</p>
                      </div>
                      <Checkbox defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Marketing Communications</p>
                        <p className="text-sm text-muted-foreground">Receive promotional offers and deals</p>
                      </div>
                      <Checkbox />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>View and manage your order history</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No orders yet</p>
                      <p className="text-sm text-muted-foreground mb-4">Start shopping to see your orders here</p>
                      <Link href="/products">
                        <Button>Browse Products</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    )
  }

  // If user is not authenticated, show sign-in/sign-up form
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold text-primary">
              ShopHub
            </Link>
            <div className="flex items-center space-x-4">
              {cartItems > 0 && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  {cartItems} items
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Back Button */}
          <div className="mb-6">
            <Link href={redirectUrl === "/account" ? "/" : redirectUrl}>
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>

          {/* Welcome Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <User className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
            <p className="text-muted-foreground text-lg">
              {isLogin
                ? "Sign in to your ShopHub account"
                : "Join ShopHub and start shopping with the best suppliers in Malawi"}
            </p>
          </div>

          {/* Benefits Cards - Only show for registration */}
          {!isLogin && (
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Early Access</h3>
                <p className="text-xs text-muted-foreground">First to know about sales</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg text-center">
                <Shield className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Secure Shopping</h3>
                <p className="text-xs text-muted-foreground">Protected transactions</p>
              </div>
            </div>
          )}

          <Card>
            <CardHeader className="text-center">
              <CardTitle>{isLogin ? "Sign In" : "Create Your Account"}</CardTitle>
              <CardDescription>
                {message
                  ? decodeURIComponent(message)
                  : isLogin
                    ? "Welcome back to ShopHub"
                    : "Join thousands of happy customers"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Cart Status */}
              {cartItems > 0 && (
                <Alert className="mb-6">
                  <ShoppingCart className="h-4 w-4" />
                  <AlertDescription>
                    You have {cartItems} item{cartItems !== 1 ? "s" : ""} in your cart (MWK {cartTotal.toLocaleString()}
                    ). {isLogin ? "Sign in" : "Create an account"} to continue with your purchase.
                  </AlertDescription>
                </Alert>
              )}

              {/* Demo Account Info - Only show for login */}
              {isLogin && (
                <Alert className="mb-6 bg-blue-50 border-blue-200">
                  <AlertDescription className="text-blue-800">
                    <strong>Demo Account:</strong>
                    <br />
                    Email: demo@shophub.mw
                    <br />
                    Password: password
                  </AlertDescription>
                </Alert>
              )}

              {/* Error Message */}
              {error && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Social Authentication */}
              <div className="space-y-3 mb-6">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => handleSocialAuth("Google")}
                  disabled={isLoading}
                >
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Continue with Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => handleSocialAuth("Facebook")}
                  disabled={isLoading}
                >
                  <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Continue with Facebook
                </Button>
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <Separator />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or {isLogin ? "sign in" : "sign up"} with email
                  </span>
                </div>
              </div>

              {/* Authentication Form */}
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {/* Name Fields - Only for registration */}
                {!isLogin && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={authFormData.firstName}
                          onChange={(e) => handleAuthInputChange("firstName", e.target.value)}
                          className="pl-10"
                          required={!isLogin}
                          disabled={isLoading}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={authFormData.lastName}
                          onChange={(e) => handleAuthInputChange("lastName", e.target.value)}
                          className="pl-10"
                          required={!isLogin}
                          disabled={isLoading}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Contact Fields - Only for registration */}
                {!isLogin && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+265 991 234 567"
                          value={authFormData.phone}
                          onChange={(e) => handleAuthInputChange("phone", e.target.value)}
                          className="pl-10"
                          disabled={isLoading}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="address"
                          placeholder="Enter your address"
                          value={authFormData.address}
                          onChange={(e) => handleAuthInputChange("address", e.target.value)}
                          className="pl-10"
                          disabled={isLoading}
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={authFormData.email}
                      onChange={(e) => handleAuthInputChange("email", e.target.value)}
                      className="pl-10"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                      value={authFormData.password}
                      onChange={(e) => handleAuthInputChange("password", e.target.value)}
                      className="pl-10 pr-10"
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {!isLogin && authFormData.password && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Password strength:</span>
                        <span
                          className={`font-medium ${
                            passwordStrength >= 75
                              ? "text-green-600"
                              : passwordStrength >= 50
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        >
                          {getPasswordStrengthText()}
                        </span>
                      </div>
                      <Progress value={passwordStrength} className="h-2" />
                    </div>
                  )}
                </div>

                {/* Confirm Password Field - Only for registration */}
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={authFormData.confirmPassword}
                        onChange={(e) => handleAuthInputChange("confirmPassword", e.target.value)}
                        className="pl-10 pr-10"
                        required={!isLogin}
                        disabled={isLoading}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {authFormData.confirmPassword && authFormData.password !== authFormData.confirmPassword && (
                      <p className="text-xs text-red-600">Passwords do not match</p>
                    )}
                    {authFormData.confirmPassword &&
                      authFormData.password === authFormData.confirmPassword &&
                      authFormData.password && (
                        <div className="flex items-center text-xs text-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Passwords match
                        </div>
                      )}
                  </div>
                )}

                {/* Terms and Newsletter - Only for registration */}
                {!isLogin && (
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="terms"
                        checked={authFormData.agreeToTerms}
                        onCheckedChange={(checked) => handleAuthInputChange("agreeToTerms", checked as boolean)}
                        disabled={isLoading}
                        className="mt-0.5"
                      />
                      <Label htmlFor="terms" className="text-sm leading-5">
                        I agree to the{" "}
                        <Link href="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="newsletter"
                        checked={authFormData.subscribeNewsletter}
                        onCheckedChange={(checked) => handleAuthInputChange("subscribeNewsletter", checked as boolean)}
                        disabled={isLoading}
                      />
                      <Label htmlFor="newsletter" className="text-sm">
                        Subscribe to our newsletter for exclusive deals and updates
                      </Label>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading || (!isLogin && !authFormData.agreeToTerms)}
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      {isLogin ? "Signing In..." : "Creating Account..."}
                    </>
                  ) : isLogin ? (
                    "Sign In"
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </form>

              {/* Toggle between Sign In and Sign Up */}
              <div className="text-center mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin)
                    setError("")
                    setAuthFormData({
                      email: "",
                      password: "",
                      confirmPassword: "",
                      firstName: "",
                      lastName: "",
                      phone: "",
                      address: "",
                      agreeToTerms: false,
                      subscribeNewsletter: true,
                    })
                  }}
                  className="text-sm text-primary hover:underline font-medium"
                  disabled={isLoading}
                >
                  {isLogin ? "Don't have an account? Create one here" : "Already have an account? Sign in here"}
                </button>
              </div>

              {/* Forgot Password - Only for login */}
              {isLogin && (
                <div className="text-center mt-4">
                  <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot your password?
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Security Information - Only for registration */}
          {!isLogin && (
            <div className="mt-8">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                <div className="flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-center mb-3">Your Information is Safe</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm text-center">
                  <div>
                    <h4 className="font-medium mb-1">🔒 Encrypted Data</h4>
                    <p className="text-muted-foreground">All personal information is encrypted and secure</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">🛡️ Privacy Protected</h4>
                    <p className="text-muted-foreground">We never share your data with third parties</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">📱 SMS Verification</h4>
                    <p className="text-muted-foreground">Phone numbers verified via secure SMS</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Support Information */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Need help {isLogin ? "signing in" : "creating your account"}?
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
              <Link href="/help" className="text-primary hover:underline">
                Help Center
              </Link>
              <span className="hidden sm:inline text-muted-foreground">•</span>
              <Link href="/contact" className="text-primary hover:underline">
                Contact Support
              </Link>
              <span className="hidden sm:inline text-muted-foreground">•</span>
              <span className="text-muted-foreground">📞 +265 1 234 567</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
