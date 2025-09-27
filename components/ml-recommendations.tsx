"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, DollarSign, Shield, Lightbulb, Sparkles, Target, Zap } from "lucide-react"
import { mlService, type MLInsights } from "@/lib/ml-service"

interface MLRecommendationsProps {
  userProfile: any
  services: any[]
  onServiceSelect: (serviceType: string) => void
}

export function MLRecommendations({ userProfile, services, onServiceSelect }: MLRecommendationsProps) {
  const [insights, setInsights] = useState<MLInsights | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateInsights = async () => {
      try {
        setLoading(true)
        const mlInsights = await mlService.generateInsights(userProfile, services)
        setInsights(mlInsights)
      } catch (error) {
        console.error("Failed to generate ML insights:", error)
      } finally {
        setLoading(false)
      }
    }

    generateInsights()
  }, [userProfile, services])

  if (loading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-600 animate-pulse" />
            <CardTitle>AI Insights Loading...</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!insights) return null

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskColor = (score: number) => {
    if (score < 30) return "text-green-600"
    if (score < 60) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="space-y-6">
      {/* AI-Powered Header */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-blue-900">AI-Powered Insights</CardTitle>
              <CardDescription className="text-blue-700">
                Personalized recommendations based on your profile and usage patterns
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Recommendations</p>
                <p className="text-2xl font-bold">{insights.recommendations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Potential Savings</p>
                <p className="text-2xl font-bold">${insights.costSavings}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Shield className={`h-8 w-8 ${getRiskColor(insights.riskScore)}`} />
              <div>
                <p className="text-sm text-gray-600">Risk Score</p>
                <p className={`text-2xl font-bold ${getRiskColor(insights.riskScore)}`}>{insights.riskScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      {insights.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              <CardTitle>Recommended Services</CardTitle>
              <CardDescription>AI-curated services based on your profile</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.recommendations.map((rec, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold capitalize">{rec.serviceType.replace("-", " ")}</h3>
                        <Badge className={getPriorityColor(rec.priority)}>{rec.priority} priority</Badge>
                        <Badge variant="outline">{Math.round(rec.confidence * 100)}% match</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{rec.reason}</p>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-semibold text-blue-600">${rec.estimatedCost}/month</span>
                        <Progress value={rec.confidence * 100} className="w-24" />
                      </div>
                    </div>
                    <Button onClick={() => onServiceSelect(rec.serviceType)} className="ml-4">
                      Get Started
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Optimization Suggestions */}
      {insights.usageOptimization.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              <CardTitle>Optimization Suggestions</CardTitle>
              <CardDescription>Ways to improve your current setup</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {insights.usageOptimization.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                  <Zap className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-yellow-800">{suggestion}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
