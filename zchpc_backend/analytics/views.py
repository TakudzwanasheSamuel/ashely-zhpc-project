from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import UserActivity, SystemMetrics, MLModel
from customers.models import Customer
from services.models import Service
from payments.models import Payment
import random

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def ml_insights(request):
    """Get ML-powered insights and recommendations"""
    customer = request.user.customer
    
    # Mock ML recommendations based on customer profile
    recommendations = []
    
    if customer.account_type == 'business':
        if customer.industry == 'technology':
            recommendations.append({
                'service_type': 'virtual-machine',
                'confidence': 0.85,
                'reason': 'Technology companies typically need scalable computing resources',
                'estimated_cost': 45.0,
                'priority': 'high'
            })
        elif customer.industry == 'retail':
            recommendations.append({
                'service_type': 'domain-registration',
                'confidence': 0.90,
                'reason': 'Essential for establishing online presence',
                'estimated_cost': 12.0,
                'priority': 'high'
            })
    
    # Usage optimization suggestions
    optimization_suggestions = [
        'Consider upgrading to a higher-tier plan for better performance',
        'Your current usage pattern suggests you could benefit from auto-scaling',
        'Regular backups are recommended for your service type'
    ]
    
    # Cost savings analysis
    cost_savings = random.uniform(10, 50)
    
    insights = {
        'recommendations': recommendations,
        'usage_optimization': optimization_suggestions,
        'cost_savings': round(cost_savings, 2),
        'risk_score': random.uniform(0.1, 0.3),  # Low risk
        'next_best_action': 'Consider adding a backup service for data protection'
    }
    
    return Response(insights)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def usage_analytics(request):
    """Get usage analytics for the customer"""
    customer = request.user.customer
    
    # Get customer services and activities
    services = Service.objects.filter(customer=customer)
    activities = UserActivity.objects.filter(customer=customer)
    
    # Calculate usage metrics
    total_services = services.count()
    active_services = services.filter(status='active').count()
    monthly_spend = sum(service.monthly_cost for service in services.filter(status='active'))
    
    # Activity patterns
    login_frequency = activities.filter(activity_type='login').count()
    service_views = activities.filter(activity_type='service_view').count()
    
    analytics = {
        'total_services': total_services,
        'active_services': active_services,
        'monthly_spend': float(monthly_spend),
        'login_frequency': login_frequency,
        'service_views': service_views,
        'engagement_score': min(100, (login_frequency + service_views) * 10),
        'usage_trends': {
            'services_growth': '+15%',
            'spending_trend': '+8%',
            'activity_level': 'High' if login_frequency > 10 else 'Medium'
        }
    }
    
    return Response(analytics)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def performance_metrics(request):
    """Get system performance metrics"""
    customer = request.user.customer
    services = Service.objects.filter(customer=customer, status='active')
    
    # Mock performance data
    performance_data = []
    for service in services:
        performance_data.append({
            'service_name': service.service_name,
            'uptime': random.uniform(95, 99.9),
            'response_time': random.uniform(100, 500),
            'cpu_usage': random.uniform(20, 80),
            'memory_usage': random.uniform(30, 90),
            'disk_usage': random.uniform(40, 85)
        })
    
    # System-wide metrics
    system_metrics = {
        'overall_uptime': 99.5,
        'average_response_time': 250,
        'total_requests': random.randint(1000, 10000),
        'error_rate': random.uniform(0.1, 2.0),
        'services': performance_data
    }
    
    return Response(system_metrics)
