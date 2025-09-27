"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Bell, BellOff, Settings, Trash2, Check, CheckCheck, Filter } from "lucide-react"
import { toast } from "sonner"

interface Notification {
  id: number
  title: string
  message: string
  notification_type: 'info' | 'success' | 'warning' | 'error' | 'service' | 'payment' | 'system'
  is_read: boolean
  is_important: boolean
  action_url?: string
  created_at: string
  read_at?: string
}

interface NotificationPreferences {
  email_service_updates: boolean
  email_payment_notifications: boolean
  email_system_alerts: boolean
  email_marketing: boolean
  in_app_service_updates: boolean
  in_app_payment_notifications: boolean
  in_app_system_alerts: boolean
  sms_critical_alerts: boolean
  sms_payment_confirmations: boolean
  digest_frequency: 'immediate' | 'hourly' | 'daily' | 'weekly'
}

export default function NotificationsPage() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    email_service_updates: true,
    email_payment_notifications: true,
    email_system_alerts: true,
    email_marketing: false,
    in_app_service_updates: true,
    in_app_payment_notifications: true,
    in_app_system_alerts: true,
    sms_critical_alerts: true,
    sms_payment_confirmations: false,
    digest_frequency: 'immediate'
  })
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'unread' | 'important'>('all')

  useEffect(() => {
    const currentCustomer = localStorage.getItem("zchpc_current_customer")
    if (!currentCustomer) {
      router.push("/auth/login")
      return
    }

    // Load sample notifications
    const sampleNotifications: Notification[] = [
      {
        id: 1,
        title: "Welcome to ZCHPC!",
        message: "Your account has been successfully created and is ready to use.",
        notification_type: 'success',
        is_read: false,
        is_important: true,
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        title: "Service Activated",
        message: "Your Virtual Machine 'Production Web Server' has been successfully activated.",
        notification_type: 'service',
        is_read: false,
        is_important: false,
        action_url: '/dashboard',
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        title: "Payment Received",
        message: "Payment of $45.00 has been successfully processed.",
        notification_type: 'payment',
        is_read: true,
        is_important: false,
        created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 4,
        title: "System Maintenance",
        message: "Scheduled maintenance will occur on Sunday from 2:00 AM to 4:00 AM.",
        notification_type: 'system',
        is_read: true,
        is_important: false,
        created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    setNotifications(sampleNotifications)
    setIsLoading(false)
  }, [router])

  const getNotificationIcon = (type: string) => {
    const icons = {
      info: 'ℹ️',
      success: '✅',
      warning: '⚠️',
      error: '❌',
      service: '🖥️',
      payment: '💳',
      system: '⚙️'
    }
    return icons[type as keyof typeof icons] || 'ℹ️'
  }

  const getNotificationColor = (type: string) => {
    const colors = {
      info: 'bg-blue-100 text-blue-800',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      error: 'bg-red-100 text-red-800',
      service: 'bg-purple-100 text-purple-800',
      payment: 'bg-green-100 text-green-800',
      system: 'bg-gray-100 text-gray-800'
    }
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const markAsRead = async (notificationId: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId 
          ? { ...notif, is_read: true, read_at: new Date().toISOString() }
          : notif
      )
    )
    toast.success("Notification marked as read")
  }

  const markAllAsRead = async () => {
    setNotifications(prev => 
      prev.map(notif => ({ 
        ...notif, 
        is_read: true, 
        read_at: new Date().toISOString() 
      }))
    )
    toast.success("All notifications marked as read")
  }

  const deleteNotification = async (notificationId: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId))
    toast.success("Notification deleted")
  }

  const updatePreferences = async (field: keyof NotificationPreferences, value: any) => {
    setPreferences(prev => ({ ...prev, [field]: value }))
    toast.success("Preferences updated")
  }

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.is_read
    if (filter === 'important') return notification.is_important
    return true
  })

  const unreadCount = notifications.filter(n => !n.is_read).length

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading notifications...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-bold text-blue-600">Notifications</h1>
                <p className="text-sm text-gray-600">Manage your notifications and preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Bell className="h-3 w-3" />
                {unreadCount} unread
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Preferences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-6">
            {/* Filter and Actions */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
                      <SelectTrigger className="w-48">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Notifications</SelectItem>
                        <SelectItem value="unread">Unread Only</SelectItem>
                        <SelectItem value="important">Important Only</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm text-gray-600">
                      {filteredNotifications.length} notification{filteredNotifications.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={markAllAsRead}>
                      <CheckCheck className="h-4 w-4 mr-2" />
                      Mark All Read
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notifications List */}
            <div className="space-y-4">
              {filteredNotifications.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <BellOff className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                    <p className="text-gray-600">
                      {filter === 'unread' ? "You're all caught up!" : 
                       filter === 'important' ? "No important notifications" : 
                       "No notifications to show"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredNotifications.map((notification) => (
                  <Card key={notification.id} className={`transition-all hover:shadow-md ${!notification.is_read ? 'border-l-4 border-l-blue-500' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="text-2xl">
                            {getNotificationIcon(notification.notification_type)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{notification.title}</h3>
                              <Badge className={getNotificationColor(notification.notification_type)}>
                                {notification.notification_type}
                              </Badge>
                              {notification.is_important && (
                                <Badge variant="destructive">Important</Badge>
                              )}
                              {!notification.is_read && (
                                <Badge variant="outline">New</Badge>
                              )}
                            </div>
                            <p className="text-gray-600 mb-2">{notification.message}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(notification.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {!notification.is_read && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteNotification(notification.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email Preferences */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Service Updates</Label>
                        <p className="text-sm text-gray-600">Get notified about service status changes</p>
                      </div>
                      <Switch
                        checked={preferences.email_service_updates}
                        onCheckedChange={(checked) => updatePreferences('email_service_updates', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Payment Notifications</Label>
                        <p className="text-sm text-gray-600">Get notified about payment confirmations</p>
                      </div>
                      <Switch
                        checked={preferences.email_payment_notifications}
                        onCheckedChange={(checked) => updatePreferences('email_payment_notifications', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">System Alerts</Label>
                        <p className="text-sm text-gray-600">Get notified about system maintenance and updates</p>
                      </div>
                      <Switch
                        checked={preferences.email_system_alerts}
                        onCheckedChange={(checked) => updatePreferences('email_system_alerts', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Marketing Emails</Label>
                        <p className="text-sm text-gray-600">Receive promotional content and offers</p>
                      </div>
                      <Switch
                        checked={preferences.email_marketing}
                        onCheckedChange={(checked) => updatePreferences('email_marketing', checked)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* In-App Preferences */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">In-App Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Service Updates</Label>
                        <p className="text-sm text-gray-600">Show service updates in the dashboard</p>
                      </div>
                      <Switch
                        checked={preferences.in_app_service_updates}
                        onCheckedChange={(checked) => updatePreferences('in_app_service_updates', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Payment Notifications</Label>
                        <p className="text-sm text-gray-600">Show payment confirmations in the dashboard</p>
                      </div>
                      <Switch
                        checked={preferences.in_app_payment_notifications}
                        onCheckedChange={(checked) => updatePreferences('in_app_payment_notifications', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">System Alerts</Label>
                        <p className="text-sm text-gray-600">Show system alerts in the dashboard</p>
                      </div>
                      <Switch
                        checked={preferences.in_app_system_alerts}
                        onCheckedChange={(checked) => updatePreferences('in_app_system_alerts', checked)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* SMS Preferences */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">SMS Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Critical Alerts</Label>
                        <p className="text-sm text-gray-600">Receive SMS for critical system alerts</p>
                      </div>
                      <Switch
                        checked={preferences.sms_critical_alerts}
                        onCheckedChange={(checked) => updatePreferences('sms_critical_alerts', checked)}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Payment Confirmations</Label>
                        <p className="text-sm text-gray-600">Receive SMS for payment confirmations</p>
                      </div>
                      <Switch
                        checked={preferences.sms_payment_confirmations}
                        onCheckedChange={(checked) => updatePreferences('sms_payment_confirmations', checked)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Frequency Settings */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Notification Frequency</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">Email Digest Frequency</Label>
                      <p className="text-sm text-gray-600 mb-2">How often to receive email digests</p>
                      <Select 
                        value={preferences.digest_frequency} 
                        onValueChange={(value: any) => updatePreferences('digest_frequency', value)}
                      >
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="hourly">Hourly</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
