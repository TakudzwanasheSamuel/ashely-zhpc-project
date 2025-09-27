"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { EnhancedDashboard } from "@/components/enhanced-dashboard"

interface Customer {
  id: number
  firstName: string
  lastName: string
  email: string
  accountType: string
  balance: number
  status: string
  companyName?: string
  industry?: string
  companyType?: string
  createdAt: string
}

interface Service {
  id: number
  serviceType: string
  serviceName: string
  status: string
  monthlyCost: number
  createdAt: string
  configuration?: any
}

export default function CustomerDashboard() {
  const router = useRouter()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentCustomer = localStorage.getItem("zchpc_current_customer")
    if (!currentCustomer) {
      router.push("/auth/login")
      return
    }

    const customerData = JSON.parse(currentCustomer)
    setCustomer(customerData)

    // Load customer services from localStorage or generate sample data
    const existingServices = localStorage.getItem(`zchpc_services_${customerData.id}`)
    if (existingServices) {
      setServices(JSON.parse(existingServices))
    } else {
      // For demo purposes, create some sample services for business accounts
      if (customerData.accountType === "business") {
        const sampleServices: Service[] = [
          {
            id: 1,
            serviceType: "virtual-machine",
            serviceName: "Production Web Server",
            status: "active",
            monthlyCost: 45.0,
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            configuration: { cpu: 4, memory: 8, storage: 200, os: "ubuntu" },
          },
        ]
        setServices(sampleServices)
        localStorage.setItem(`zchpc_services_${customerData.id}`, JSON.stringify(sampleServices))
      }
    }

    setIsLoading(false)
  }, [router])

  const handleServiceCreate = () => {
    router.push("/services/register")
  }

  const handleLogout = () => {
    localStorage.removeItem("zchpc_current_customer")
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your personalized dashboard...</p>
        </div>
      </div>
    )
  }

  if (!customer) {
    return null
  }

  return <EnhancedDashboard customer={customer} services={services} onServiceCreate={handleServiceCreate} />
}
