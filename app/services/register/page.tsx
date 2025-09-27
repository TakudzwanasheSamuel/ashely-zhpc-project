"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function ServiceRegistrationPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    serviceType: "",
    serviceName: "",
    vmConfig: {
      cpu: "",
      memory: "",
      storage: "",
      os: "",
    },
    domainName: "",
    hostingPlan: "",
    paymentMethod: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleVmConfigChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      vmConfig: {
        ...prev.vmConfig,
        [field]: value,
      },
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("Service registration successful! Your service request has been submitted and is being processed.")

    setIsLoading(false)

    // Reset form
    setFormData({
      serviceType: "",
      serviceName: "",
      vmConfig: {
        cpu: "",
        memory: "",
        storage: "",
        os: "",
      },
      domainName: "",
      hostingPlan: "",
      paymentMethod: "",
    })

    // Redirect to dashboard
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-800">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <img src="/images/zchpc-logo.png" alt="ZCHPC Logo" className="h-12 w-auto mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-blue-600">Register New Service</h1>
            <p className="text-gray-600">Select and configure the ZCHPC service you need</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Service Type Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Service Type *</label>
              <select
                value={formData.serviceType}
                onChange={(e) => handleInputChange("serviceType", e.target.value)}
                className="w-full p-3 border rounded-lg"
                required
              >
                <option value="">Select a service</option>
                <option value="virtual-machine">Virtual Machine</option>
                <option value="domain-registration">Domain Registration</option>
                <option value="cloud-hosting">Cloud Hosting</option>
                <option value="web-hosting">Web Hosting</option>
              </select>
            </div>

            {/* Service Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Service Name *</label>
              <input
                type="text"
                value={formData.serviceName}
                onChange={(e) => handleInputChange("serviceName", e.target.value)}
                placeholder="e.g., My Web Server, Company Website"
                className="w-full p-3 border rounded-lg"
                required
              />
            </div>

            {/* Conditional Fields based on Service Type */}
            {formData.serviceType === "virtual-machine" && (
              <div className="border p-4 rounded-lg bg-blue-50">
                <h3 className="font-semibold text-blue-700 mb-4">Virtual Machine Configuration</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">CPU Cores</label>
                    <input
                      type="number"
                      value={formData.vmConfig.cpu}
                      onChange={(e) => handleVmConfigChange("cpu", e.target.value)}
                      placeholder="e.g., 2"
                      className="w-full p-3 border rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Memory (GB)</label>
                    <input
                      type="number"
                      value={formData.vmConfig.memory}
                      onChange={(e) => handleVmConfigChange("memory", e.target.value)}
                      placeholder="e.g., 4"
                      className="w-full p-3 border rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Storage (GB)</label>
                    <input
                      type="number"
                      value={formData.vmConfig.storage}
                      onChange={(e) => handleVmConfigChange("storage", e.target.value)}
                      placeholder="e.g., 100"
                      className="w-full p-3 border rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Operating System</label>
                    <select
                      value={formData.vmConfig.os}
                      onChange={(e) => handleVmConfigChange("os", e.target.value)}
                      className="w-full p-3 border rounded-lg"
                      required
                    >
                      <option value="">Select OS</option>
                      <option value="ubuntu">Ubuntu</option>
                      <option value="centos">CentOS</option>
                      <option value="windows">Windows Server</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {formData.serviceType === "domain-registration" && (
              <div className="border p-4 rounded-lg bg-green-50">
                <h3 className="font-semibold text-green-700 mb-4">Domain Registration</h3>
                <div>
                  <label className="block text-sm font-medium mb-1">Domain Name *</label>
                  <input
                    type="text"
                    value={formData.domainName}
                    onChange={(e) => handleInputChange("domainName", e.target.value)}
                    placeholder="yourdomain.com"
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
              </div>
            )}

            {(formData.serviceType === "cloud-hosting" || formData.serviceType === "web-hosting") && (
              <div className="border p-4 rounded-lg bg-purple-50">
                <h3 className="font-semibold text-purple-700 mb-4">Hosting Plan</h3>
                <div>
                  <label className="block text-sm font-medium mb-1">Select Plan *</label>
                  <select
                    value={formData.hostingPlan}
                    onChange={(e) => handleInputChange("hostingPlan", e.target.value)}
                    className="w-full p-3 border rounded-lg"
                    required
                  >
                    <option value="">Choose a hosting plan</option>
                    <option value="basic">Basic Hosting ($8/month)</option>
                    <option value="premium">Premium Hosting ($15/month)</option>
                    <option value="enterprise">Enterprise Hosting (Custom)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium mb-2">Payment Method *</label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                className="w-full p-3 border rounded-lg"
                required
              >
                <option value="">Select payment method</option>
                <option value="credit-card">Credit Card</option>
                <option value="paypal">PayPal</option>
                <option value="bank-transfer">Bank Transfer</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              disabled={isLoading || !formData.serviceType}
            >
              {isLoading ? "Submitting Request..." : "Register Service"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
