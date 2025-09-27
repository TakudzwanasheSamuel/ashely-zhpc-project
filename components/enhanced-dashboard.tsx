"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Server,
  Globe,
  Cloud,
  Database,
  Plus,
  TrendingUp,
  DollarSign,
  Activity,
  Bell,
  Settings,
  User,
  BarChart3,
  Sparkles,
} from "lucide-react"
import { MLRecommendations } from "./ml-recommendations"

interface Service {
  id: string
  serviceType: string
  serviceName: string
  status: "active" | "pending" | "suspended" | "terminated"
  monthlyCost: number
  createdAt: string
  configuration?: any
}

interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  accountType: string
  balance: number
  status: string
  companyName?: string
  industry?: string
}

interface EnhancedDashboardProps {
  customer: Customer
  services: Service[]
  onServiceCreate: () => void
}

export function EnhancedDashboard({ customer, services, onServiceCreate }: EnhancedDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "success",
      message: "Welcome to ZCHPC! Your account is ready.",
      timestamp: new Date().toISOString(),
    },
  ])

  const getServiceIcon = (serviceType: string) => {
    const icons = {
      "virtual-machine": Server,
      "domain-registration": Globe,
      "cloud-hosting": Cloud,
      "web-hosting": Database,
    }
    return icons[serviceType as keyof typeof icons] || Server
  }

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      suspended: "bg-red-100 text-red-800",
      terminated: "bg-gray-100 text-gray-800",
    }
    return colors[status as keyof typeof colors] || colors.pending
  }

  const totalMonthlyCost = services.reduce((sum, service) => sum + service.monthlyCost, 0)
  const activeServices = services.filter((s) => s.status === "active")
  const pendingServices = services.filter((s) => s.status === "pending")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/zchpc-logo.png" alt="ZCHPC Logo" className="h-10 w-auto" />
              <div>
                <h1 className="text-xl font-bold text-blue-600">ZCHPC Dashboard</h1>
                <p className="text-sm text-gray-600">
                  Welcome back, {customer.firstName}!
                  <span className="ml-2 text-blue-600">✨ AI-Enhanced Experience</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => window.location.href = '/notifications'}>
                <Bell className="h-4 w-4 mr-2" />
                Notifications
                {notifications.length > 0 && <Badge className="ml-2 bg-red-500">{notifications.length}</Badge>}
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.location.href = '/settings'}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.location.href = '/profile'}>
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center gap-2">
              <Server className="h-4 w-4" />
              My Services
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Welcome Card for New Users */}
            {services.length === 0 && (
              <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <Sparkles className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-blue-900">Welcome to ZCHPC, {customer.firstName}! 🎉</CardTitle>
                      <CardDescription className="text-blue-700">
                        Your account is ready. Let's get you started with your first service.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button onClick={onServiceCreate} className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Create Your First Service
                    </Button>
                    <Button variant="outline">
                      <Globe className="h-4 w-4 mr-2" />
                      Browse Service Catalog
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Services</p>
                      <p className="text-3xl font-bold text-green-600">{activeServices.length}</p>
                      <p className="text-xs text-gray-500 mt-1">{pendingServices.length} pending</p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-full">
                      <Activity className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Monthly Cost</p>
                      <p className="text-3xl font-bold text-blue-600">${totalMonthlyCost.toFixed(2)}</p>
                      <p className="text-xs text-gray-500 mt-1">Current billing cycle</p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full">
                      <DollarSign className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Account Balance</p>
                      <p className="text-3xl font-bold text-purple-600">${customer.balance.toFixed(2)}</p>
                      <p className="text-xs text-gray-500 mt-1">Available credit</p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-full">
                      <TrendingUp className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Account Status</p>
                      <p className="text-3xl font-bold text-orange-600 capitalize">{customer.status}</p>
                      <p className="text-xs text-gray-500 mt-1">All systems operational</p>
                    </div>
                    <div className="p-3 bg-orange-100 rounded-full">
                      <User className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Services */}
            {services.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recent Services</CardTitle>
                      <CardDescription>Your latest service activities</CardDescription>
                    </div>
                    <Button onClick={onServiceCreate} size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Service
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {services.slice(0, 3).map((service) => {
                      const IconComponent = getServiceIcon(service.serviceType)
                      return (
                        <div
                          key={service.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <IconComponent className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{service.serviceName}</h3>
                              <p className="text-sm text-gray-600 capitalize">
                                {service.serviceType.replace("-", " ")}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge className={getStatusColor(service.status)}>{service.status}</Badge>
                            <span className="font-semibold text-blue-600">${service.monthlyCost}/mo</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">My Services</h2>
                <p className="text-gray-600">Manage all your ZCHPC services</p>
              </div>
              <Button onClick={onServiceCreate}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Service
              </Button>
            </div>

            {services.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Server className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No Services Yet</h3>
                  <p className="text-gray-600 mb-6">Get started by creating your first service</p>
                  <Button onClick={onServiceCreate} size="lg">
                    <Plus className="h-5 w-5 mr-2" />
                    Create Your First Service
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => {
                  const IconComponent = getServiceIcon(service.serviceType)
                  return (
                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <IconComponent className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{service.serviceName}</CardTitle>
                              <CardDescription className="capitalize">
                                {service.serviceType.replace("-", " ")}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge className={getStatusColor(service.status)}>{service.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Monthly Cost</span>
                            <span className="text-lg font-semibold text-blue-600">${service.monthlyCost}/month</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Created</span>
                            <span className="text-sm">{new Date(service.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                              Manage
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                              Monitor
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="ai-insights" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">AI-Powered Insights</h2>
              <p className="text-gray-600">Personalized recommendations and optimization suggestions</p>
            </div>
            <MLRecommendations
              userProfile={customer}
              services={services}
              onServiceSelect={(serviceType) => {
                // Navigate to service creation with pre-selected type
                onServiceCreate()
              }}
            />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Usage Analytics</h2>
              <p className="text-gray-600">Track your service usage and performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cost Trends</CardTitle>
                  <CardDescription>Monthly spending over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                      <p>Analytics data will appear here</p>
                      <p className="text-sm">as you use more services</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Service Performance</CardTitle>
                  <CardDescription>Uptime and performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {services.length > 0 ? (
                      services.map((service) => (
                        <div key={service.id} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{service.serviceName}</span>
                          <div className="flex items-center gap-2">
                            <Progress value={95} className="w-20" />
                            <span className="text-sm text-green-600">95%</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-gray-500 py-8">
                        <Activity className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                        <p>No performance data yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
