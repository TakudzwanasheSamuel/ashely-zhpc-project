"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Users, 
  Server, 
  Globe, 
  Cloud, 
  Database, 
  DollarSign, 
  Bell, 
  Settings, 
  BarChart3, 
  TrendingUp,
  Activity,
  Shield,
  Mail,
  Phone,
  Building,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Lock
} from "lucide-react"

interface Customer {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  accountType: string
  companyName?: string
  status: string
  balance: number
  createdAt: string
  lastLogin?: string
}

interface Service {
  id: number
  customerId: number
  serviceName: string
  serviceType: string
  status: string
  monthlyCost: number
  createdAt: string
  customerName: string
}

interface Notification {
  id: number
  title: string
  message: string
  type: string
  isRead: boolean
  isImportant: boolean
  createdAt: string
  userName: string
}

interface Payment {
  id: number
  customerId: number
  amount: number
  status: string
  method: string
  reference: string
  createdAt: string
  customerName: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDemoMode, setIsDemoMode] = useState(false)
  
  // Real data from API
  const [customers, setCustomers] = useState<Customer[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeCustomers: 0,
    totalServices: 0,
    activeServices: 0,
    totalRevenue: 0,
    unreadNotifications: 0
  })

  // API Base URL
  const API_BASE = 'http://localhost:8000/admin/dashboard/api'

  // Check authentication and load data
  useEffect(() => {
    const adminToken = localStorage.getItem('admin_token')
    if (!adminToken) {
      router.push('/admin/login')
      return
    }
    loadDashboardData()
  }, [router])

  const loadDashboardData = async () => {
    setIsLoading(true)
    try {
      // Check if admin is authenticated
      const adminToken = localStorage.getItem('admin_token')
      if (!adminToken) {
        // For demo purposes, use sample data if no token
        setStats({
          totalCustomers: 25,
          activeCustomers: 20,
          totalServices: 15,
          activeServices: 12,
          totalRevenue: 1250.00,
          unreadNotifications: 3
        })
        
        // Set sample data
        setCustomers([
          {
            id: 1,
            firstName: "John",
            lastName: "Doe",
            email: "john@example.com",
            phone: "+263 77 123 4567",
            accountType: "business",
            companyName: "Tech Solutions Ltd",
            status: "active",
            balance: 150.00,
            createdAt: "2024-01-15",
            lastLogin: "2024-01-20"
          },
          {
            id: 2,
            firstName: "Jane",
            lastName: "Smith",
            email: "jane@example.com",
            accountType: "individual",
            status: "active",
            balance: 75.50,
            createdAt: "2024-01-18",
            lastLogin: "2024-01-19"
          }
        ])
        
        setServices([
          {
            id: 1,
            customerId: 1,
            serviceName: "Production Web Server",
            serviceType: "virtual-machine",
            status: "active",
            monthlyCost: 45.00,
            createdAt: "2024-01-15",
            customerName: "John Doe"
          },
          {
            id: 2,
            customerId: 2,
            serviceName: "Personal Website",
            serviceType: "web-hosting",
            status: "active",
            monthlyCost: 15.00,
            createdAt: "2024-01-18",
            customerName: "Jane Smith"
          }
        ])
        
        setNotifications([
          {
            id: 1,
            title: "New Customer Registration",
            message: "John Doe registered for business account",
            type: "info",
            isRead: false,
            isImportant: false,
            createdAt: "2024-01-20",
            userName: "System"
          },
          {
            id: 2,
            title: "Service Activation",
            message: "Virtual Machine activated for Tech Solutions Ltd",
            type: "success",
            isRead: true,
            isImportant: false,
            createdAt: "2024-01-19",
            userName: "System"
          }
        ])
        
        setPayments([
          {
            id: 1,
            customerId: 1,
            amount: 45.00,
            status: "completed",
            method: "paynow",
            reference: "PAY-001",
            createdAt: "2024-01-20",
            customerName: "John Doe"
          },
          {
            id: 2,
            customerId: 2,
            amount: 15.00,
            status: "pending",
            method: "bank-transfer",
            reference: "PAY-002",
            createdAt: "2024-01-19",
            customerName: "Jane Smith"
          }
        ])
        
        setIsDemoMode(true)
        setIsLoading(false)
        return
      }

      // Load statistics
      const statsResponse = await fetch(`${API_BASE}/stats/`, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!statsResponse.ok) {
        throw new Error('Failed to load statistics')
      }
      
      const statsData = await statsResponse.json()
      setStats({
        totalCustomers: statsData.customers.total,
        activeCustomers: statsData.customers.active,
        totalServices: statsData.services.total,
        activeServices: statsData.services.active,
        totalRevenue: statsData.payments.revenue,
        unreadNotifications: statsData.notifications.unread
      })

      // Load customers
      const customersResponse = await fetch(`${API_BASE}/customers/`, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (customersResponse.ok) {
        const customersData = await customersResponse.json()
        setCustomers(customersData.customers || [])
      }

      // Load services
      const servicesResponse = await fetch(`${API_BASE}/services/`, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (servicesResponse.ok) {
        const servicesData = await servicesResponse.json()
        setServices(servicesData.services || [])
      }

      // Load notifications
      const notificationsResponse = await fetch(`${API_BASE}/notifications/`, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (notificationsResponse.ok) {
        const notificationsData = await notificationsResponse.json()
        setNotifications(notificationsData.notifications || [])
      }

      // Load payments
      const paymentsResponse = await fetch(`${API_BASE}/payments/`, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (paymentsResponse.ok) {
        const paymentsData = await paymentsResponse.json()
        setPayments(paymentsData.payments || [])
      }

    } catch (error) {
      console.error('Error loading dashboard data:', error)
      // Set fallback data on error
      setStats({
        totalCustomers: 0,
        activeCustomers: 0,
        totalServices: 0,
        activeServices: 0,
        totalRevenue: 0,
        unreadNotifications: 0
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Customer Management Functions
  const handleCustomerAction = async (customerId: number, action: string) => {
    setIsSaving(true)
    
    if (isDemoMode) {
      // Demo mode - simulate action
      setTimeout(() => {
        alert(`Demo: Customer ${action} successfully! (This is sample data)`)
        setIsSaving(false)
      }, 1000)
      return
    }
    
    try {
      const response = await fetch(`${API_BASE}/customers/${customerId}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({ status: action })
      })
      
      if (response.ok) {
        await loadDashboardData() // Reload data
        alert(`Customer ${action} successfully!`)
      }
    } catch (error) {
      console.error('Error updating customer:', error)
      alert('Error updating customer')
    } finally {
      setIsSaving(false)
    }
  }

  // Service Management Functions
  const handleServiceAction = async (serviceId: number, action: string) => {
    setIsSaving(true)
    
    if (isDemoMode) {
      // Demo mode - simulate action
      setTimeout(() => {
        alert(`Demo: Service ${action} successfully! (This is sample data)`)
        setIsSaving(false)
      }, 1000)
      return
    }
    
    try {
      const response = await fetch(`${API_BASE}/services/${serviceId}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({ status: action })
      })
      
      if (response.ok) {
        await loadDashboardData() // Reload data
        alert(`Service ${action} successfully!`)
      }
    } catch (error) {
      console.error('Error updating service:', error)
      alert('Error updating service')
    } finally {
      setIsSaving(false)
    }
  }

  // Notification Functions
  const handleSendNotification = async (targetType: string, targetId?: number) => {
    const title = prompt('Notification Title:')
    const message = prompt('Notification Message:')
    
    if (!title || !message) return

    setIsSaving(true)
    
    if (isDemoMode) {
      // Demo mode - simulate action
      setTimeout(() => {
        alert(`Demo: Notification sent successfully! (This is sample data)`)
        setIsSaving(false)
      }, 1000)
      return
    }
    
    try {
      const response = await fetch(`${API_BASE}/notifications/send/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({
          target_type: targetType,
          target_id: targetId,
          title,
          message,
          notification_type: 'info',
          is_important: false
        })
      })
      
      if (response.ok) {
        const result = await response.json()
        alert(`Notification sent to ${result.notifications_created} user(s)`)
        await loadDashboardData() // Reload data
      }
    } catch (error) {
      console.error('Error sending notification:', error)
      alert('Error sending notification')
    } finally {
      setIsSaving(false)
    }
  }

  // Bulk Operations
  const handleBulkCustomerAction = async (customerIds: number[], action: string) => {
    setIsSaving(true)
    try {
      const response = await fetch(`${API_BASE}/bulk/customers/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({
          customer_ids: customerIds,
          action,
          reason: `Bulk ${action} by admin`
        })
      })
      
      if (response.ok) {
        const result = await response.json()
        alert(result.message)
        await loadDashboardData() // Reload data
      }
    } catch (error) {
      console.error('Error performing bulk action:', error)
      alert('Error performing bulk action')
    } finally {
      setIsSaving(false)
    }
  }

  // System Announcement
  const handleSystemAnnouncement = async () => {
    const title = prompt('Announcement Title:')
    const message = prompt('Announcement Message:')
    
    if (!title || !message) return

    setIsSaving(true)
    
    if (isDemoMode) {
      // Demo mode - simulate action
      setTimeout(() => {
        alert(`Demo: System announcement sent successfully! (This is sample data)`)
        setIsSaving(false)
      }, 1000)
      return
    }
    
    try {
      const response = await fetch(`${API_BASE}/announcements/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify({
          title,
          message,
          type: 'info',
          is_important: true
        })
      })
      
      if (response.ok) {
        const result = await response.json()
        alert(`System announcement sent to ${result.notifications_created} users`)
        await loadDashboardData() // Reload data
      }
    } catch (error) {
      console.error('Error sending announcement:', error)
      alert('Error sending announcement')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  // Calculate statistics from loaded data
  const totalCustomers = stats.totalCustomers
  const activeCustomers = stats.activeCustomers
  const totalServices = stats.totalServices
  const activeServices = stats.activeServices
  const totalRevenue = stats.totalRevenue
  const unreadNotifications = stats.unreadNotifications

  const getServiceIcon = (type: string) => {
    const icons = {
      "virtual-machine": Server,
      "domain-registration": Globe,
      "cloud-hosting": Cloud,
      "web-hosting": Database,
    }
    return icons[type as keyof typeof icons] || Server
  }

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      suspended: "bg-red-100 text-red-800",
      completed: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || customer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/zchpc-logo.png" alt="ZCHPC Logo" className="h-10 w-auto" />
            <div>
              <h1 className="text-xl font-bold text-blue-600">ZCHPC Admin Dashboard</h1>
              <p className="text-sm text-gray-600">System Administration & Management</p>
              {isDemoMode && (
                <div className="mt-1">
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                    Demo Mode - Sample Data
                  </Badge>
                </div>
              )}
            </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleSendNotification('all')}
                disabled={isSaving}
              >
                <Bell className="h-4 w-4 mr-2" />
                Send Notification
                {unreadNotifications > 0 && <Badge className="ml-2 bg-red-500">{unreadNotifications}</Badge>}
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleSystemAnnouncement}
                disabled={isSaving}
              >
                <Mail className="h-4 w-4 mr-2" />
                System Announcement
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push('/')}>
                <Activity className="h-4 w-4 mr-2" />
                View Site
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  localStorage.removeItem('admin_token')
                  router.push('/admin/login')
                }}
              >
                <Lock className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="customers" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Customers
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center gap-2">
              <Server className="h-4 w-4" />
              Services
            </TabsTrigger>
            <TabsTrigger value="payments" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Customers</p>
                      <p className="text-3xl font-bold text-blue-600">{totalCustomers}</p>
                      <p className="text-xs text-gray-500 mt-1">{activeCustomers} active</p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Services</p>
                      <p className="text-3xl font-bold text-green-600">{activeServices}</p>
                      <p className="text-xs text-gray-500">{totalServices} total</p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-full">
                      <Server className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-3xl font-bold text-purple-600">${totalRevenue.toFixed(2)}</p>
                      <p className="text-xs text-gray-500 mt-1">This month</p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-full">
                      <DollarSign className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Notifications</p>
                      <p className="text-3xl font-bold text-orange-600">{unreadNotifications}</p>
                      <p className="text-xs text-gray-500 mt-1">Unread</p>
                    </div>
                    <div className="p-3 bg-orange-100 rounded-full">
                      <Bell className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Customers</CardTitle>
                  <CardDescription>Latest customer registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {customers.slice(0, 5).map((customer) => (
                      <div key={customer.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-full">
                            <Users className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium">{customer.firstName} {customer.lastName}</p>
                            <p className="text-sm text-gray-600">{customer.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(customer.status)}>{customer.status}</Badge>
                          <span className="text-sm text-gray-500">{customer.createdAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Services</CardTitle>
                  <CardDescription>Latest service activations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {services.slice(0, 5).map((service) => {
                      const IconComponent = getServiceIcon(service.serviceType)
                      return (
                        <div key={service.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-full">
                              <IconComponent className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium">{service.serviceName}</p>
                              <p className="text-sm text-gray-600">{service.customerName}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(service.status)}>{service.status}</Badge>
                            <span className="text-sm text-gray-500">${service.monthlyCost}/mo</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Customer Management</h2>
                <p className="text-gray-600">Manage customer accounts and information</p>
              </div>
              <Button>
                <Users className="h-4 w-4 mr-2" />
                Add Customer
              </Button>
            </div>

            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Input
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Customers Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Account Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCustomers.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{customer.firstName} {customer.lastName}</p>
                            <p className="text-sm text-gray-600">{customer.email}</p>
                            {customer.companyName && (
                              <p className="text-sm text-blue-600">{customer.companyName}</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {customer.accountType}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(customer.status)}>
                            {customer.status}
                          </Badge>
                        </TableCell>
                        <TableCell>${customer.balance.toFixed(2)}</TableCell>
                        <TableCell>{customer.lastLogin || 'Never'}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm">Edit</Button>
                            {customer.status === 'active' ? (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleCustomerAction(customer.id, 'suspended')}
                                disabled={isSaving}
                              >
                                Suspend
                              </Button>
                            ) : (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleCustomerAction(customer.id, 'active')}
                                disabled={isSaving}
                              >
                                Activate
                              </Button>
                            )}
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleSendNotification('customer', customer.id)}
                              disabled={isSaving}
                            >
                              Notify
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Service Management</h2>
                <p className="text-gray-600">Manage customer services and infrastructure</p>
              </div>
              <Button>
                <Server className="h-4 w-4 mr-2" />
                Add Service
              </Button>
            </div>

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
                          <span className="text-sm text-gray-600">Customer</span>
                          <span className="text-sm font-medium">{service.customerName}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Monthly Cost</span>
                          <span className="text-lg font-semibold text-blue-600">${service.monthlyCost}/month</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Created</span>
                          <span className="text-sm">{service.createdAt}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            Manage
                          </Button>
                          {service.status === 'active' ? (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                              onClick={() => handleServiceAction(service.id, 'suspended')}
                              disabled={isSaving}
                            >
                              Suspend
                            </Button>
                          ) : (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                              onClick={() => handleServiceAction(service.id, 'active')}
                              disabled={isSaving}
                            >
                              Activate
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Payment Management</h2>
                <p className="text-gray-600">Track payments and revenue</p>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reference</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-mono">{payment.reference}</TableCell>
                        <TableCell>{payment.customerName}</TableCell>
                        <TableCell className="font-semibold">${payment.amount.toFixed(2)}</TableCell>
                        <TableCell className="capitalize">{payment.method.replace("-", " ")}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(payment.status)}>
                            {payment.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{payment.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm">Process</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Notification Management</h2>
                <p className="text-gray-600">Manage system notifications</p>
              </div>
              <Button>
                <Bell className="h-4 w-4 mr-2" />
                Send Notification
              </Button>
            </div>

            <div className="space-y-4">
              {notifications.map((notification) => (
                <Card key={notification.id} className={`transition-all hover:shadow-md ${!notification.isRead ? 'border-l-4 border-l-blue-500' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="text-2xl">
                          {notification.type === 'info' && 'ℹ️'}
                          {notification.type === 'success' && '✅'}
                          {notification.type === 'warning' && '⚠️'}
                          {notification.type === 'error' && '❌'}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{notification.title}</h3>
                            <Badge className={getStatusColor(notification.type)}>
                              {notification.type}
                            </Badge>
                            {notification.isImportant && (
                              <Badge variant="destructive">Important</Badge>
                            )}
                            {!notification.isRead && (
                              <Badge variant="outline">New</Badge>
                            )}
                          </div>
                          <p className="text-gray-600 mb-2">{notification.message}</p>
                          <p className="text-sm text-gray-500">
                            {notification.userName} • {notification.createdAt}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!notification.isRead && (
                          <Button variant="outline" size="sm">
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
