"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Settings, User, Shield, Bell, Palette, Globe, Save, RotateCcw } from "lucide-react"
import { toast } from "sonner"

interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  language: 'en' | 'sn' | 'nd'
  timezone: string
  dashboard_layout: 'compact' | 'comfortable' | 'spacious'
  show_analytics: boolean
  show_recommendations: boolean
  show_recent_activity: boolean
  profile_visibility: 'public' | 'private' | 'contacts'
  data_sharing: boolean
  analytics_tracking: boolean
  two_factor_enabled: boolean
  login_notifications: boolean
  session_timeout: number
  email_digest: 'never' | 'daily' | 'weekly' | 'monthly'
}

export default function SettingsPage() {
  const router = useRouter()
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'light',
    language: 'en',
    timezone: 'Africa/Harare',
    dashboard_layout: 'comfortable',
    show_analytics: true,
    show_recommendations: true,
    show_recent_activity: true,
    profile_visibility: 'private',
    data_sharing: false,
    analytics_tracking: true,
    two_factor_enabled: false,
    login_notifications: true,
    session_timeout: 30,
    email_digest: 'weekly'
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const currentCustomer = localStorage.getItem("zchpc_current_customer")
    if (!currentCustomer) {
      router.push("/auth/login")
      return
    }

    // Load settings from localStorage or use defaults
    const savedSettings = localStorage.getItem("zchpc_user_settings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
    setIsLoading(false)
  }, [router])

  const updateSetting = (field: keyof UserSettings, value: any) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  const saveSettings = async () => {
    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Save to localStorage
      localStorage.setItem("zchpc_user_settings", JSON.stringify(settings))
      
      toast.success("Settings saved successfully!")
    } catch (error) {
      toast.error("Failed to save settings")
    } finally {
      setIsSaving(false)
    }
  }

  const resetSettings = async () => {
    const defaultSettings: UserSettings = {
      theme: 'light',
      language: 'en',
      timezone: 'Africa/Harare',
      dashboard_layout: 'comfortable',
      show_analytics: true,
      show_recommendations: true,
      show_recent_activity: true,
      profile_visibility: 'private',
      data_sharing: false,
      analytics_tracking: true,
      two_factor_enabled: false,
      login_notifications: true,
      session_timeout: 30,
      email_digest: 'weekly'
    }
    
    setSettings(defaultSettings)
    localStorage.setItem("zchpc_user_settings", JSON.stringify(defaultSettings))
    toast.success("Settings reset to defaults")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading settings...</p>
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
                <h1 className="text-xl font-bold text-blue-600">Settings</h1>
                <p className="text-sm text-gray-600">Manage your account preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={resetSettings}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
              <Button onClick={saveSettings} disabled={isSaving}>
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="appearance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="appearance" className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Appearance
            </TabsTrigger>
            <TabsTrigger value="account" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Account
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Privacy
            </TabsTrigger>
          </TabsList>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize the look and feel of your dashboard</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium">Theme</Label>
                    <p className="text-sm text-gray-600 mb-2">Choose your preferred theme</p>
                    <Select value={settings.theme} onValueChange={(value: any) => updateSetting('theme', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto (System)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Language</Label>
                    <p className="text-sm text-gray-600 mb-2">Select your preferred language</p>
                    <Select value={settings.language} onValueChange={(value: any) => updateSetting('language', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="sn">Shona</SelectItem>
                        <SelectItem value="nd">Ndebele</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Separator />
                <div>
                  <Label className="text-sm font-medium">Dashboard Layout</Label>
                  <p className="text-sm text-gray-600 mb-2">Choose how compact you want your dashboard</p>
                  <Select value={settings.dashboard_layout} onValueChange={(value: any) => updateSetting('dashboard_layout', value)}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                      <SelectItem value="spacious">Spacious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Settings */}
          <TabsContent value="account" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
                <CardDescription>Manage your account preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium">Timezone</Label>
                  <p className="text-sm text-gray-600 mb-2">Set your local timezone</p>
                  <Select value={settings.timezone} onValueChange={(value: any) => updateSetting('timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Africa/Harare">Africa/Harare (Zimbabwe)</SelectItem>
                      <SelectItem value="Africa/Johannesburg">Africa/Johannesburg (South Africa)</SelectItem>
                      <SelectItem value="Africa/Gaborone">Africa/Gaborone (Botswana)</SelectItem>
                      <SelectItem value="Africa/Windhoek">Africa/Windhoek (Namibia)</SelectItem>
                      <SelectItem value="Africa/Lusaka">Africa/Lusaka (Zambia)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator />
                <div>
                  <Label className="text-sm font-medium">Email Digest</Label>
                  <p className="text-sm text-gray-600 mb-2">How often to receive email summaries</p>
                  <Select value={settings.email_digest} onValueChange={(value: any) => updateSetting('email_digest', value)}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="never">Never</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Manage your account security preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                    </div>
                    <Switch
                      checked={settings.two_factor_enabled}
                      onCheckedChange={(checked) => updateSetting('two_factor_enabled', checked)}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Login Notifications</Label>
                      <p className="text-sm text-gray-600">Get notified when someone logs into your account</p>
                    </div>
                    <Switch
                      checked={settings.login_notifications}
                      onCheckedChange={(checked) => updateSetting('login_notifications', checked)}
                    />
                  </div>
                  <Separator />
                  <div>
                    <Label className="text-sm font-medium">Session Timeout</Label>
                    <p className="text-sm text-gray-600 mb-2">Automatically log out after inactivity (minutes)</p>
                    <Select value={settings.session_timeout.toString()} onValueChange={(value) => updateSetting('session_timeout', parseInt(value))}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                        <SelectItem value="480">8 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Dashboard Notifications</CardTitle>
                <CardDescription>Choose what to display on your dashboard</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Show Analytics</Label>
                      <p className="text-sm text-gray-600">Display usage analytics and charts</p>
                    </div>
                    <Switch
                      checked={settings.show_analytics}
                      onCheckedChange={(checked) => updateSetting('show_analytics', checked)}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Show Recommendations</Label>
                      <p className="text-sm text-gray-600">Display AI-powered service recommendations</p>
                    </div>
                    <Switch
                      checked={settings.show_recommendations}
                      onCheckedChange={(checked) => updateSetting('show_recommendations', checked)}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Show Recent Activity</Label>
                      <p className="text-sm text-gray-600">Display recent account activity</p>
                    </div>
                    <Switch
                      checked={settings.show_recent_activity}
                      onCheckedChange={(checked) => updateSetting('show_recent_activity', checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Settings */}
          <TabsContent value="privacy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Control your privacy and data sharing preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Profile Visibility</Label>
                    <p className="text-sm text-gray-600 mb-2">Control who can see your profile information</p>
                    <Select value={settings.profile_visibility} onValueChange={(value: any) => updateSetting('profile_visibility', value)}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="contacts">Contacts Only</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Data Sharing</Label>
                      <p className="text-sm text-gray-600">Allow sharing of anonymized data for service improvement</p>
                    </div>
                    <Switch
                      checked={settings.data_sharing}
                      onCheckedChange={(checked) => updateSetting('data_sharing', checked)}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Analytics Tracking</Label>
                      <p className="text-sm text-gray-600">Allow tracking of usage patterns for better service</p>
                    </div>
                    <Switch
                      checked={settings.analytics_tracking}
                      onCheckedChange={(checked) => updateSetting('analytics_tracking', checked)}
                    />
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
