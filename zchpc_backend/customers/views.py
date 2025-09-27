from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Customer
from services.models import Service
from payments.models import Payment

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard(request):
    """Customer dashboard data"""
    customer = request.user.customer
    
    # Get customer services
    services = Service.objects.filter(customer=customer)
    active_services = services.filter(status='active')
    pending_services = services.filter(status='pending')
    
    # Calculate total monthly cost
    total_monthly_cost = sum(service.monthly_cost for service in active_services)
    
    # Get recent payments
    recent_payments = Payment.objects.filter(customer=customer).order_by('-created_at')[:5]
    
    dashboard_data = {
        'customer': {
            'id': customer.id,
            'first_name': customer.first_name,
            'last_name': customer.last_name,
            'email': customer.email,
            'account_type': customer.account_type,
            'status': customer.status,
            'balance': float(customer.balance),
            'company_name': customer.company_name,
            'industry': customer.industry,
        },
        'stats': {
            'active_services': active_services.count(),
            'pending_services': pending_services.count(),
            'total_services': services.count(),
            'monthly_cost': float(total_monthly_cost),
        },
        'recent_services': [
            {
                'id': service.id,
                'service_name': service.service_name,
                'service_type': service.service_type.name,
                'status': service.status,
                'monthly_cost': float(service.monthly_cost),
                'created_at': service.created_at.isoformat(),
            }
            for service in services[:5]
        ],
        'recent_payments': [
            {
                'id': payment.id,
                'amount': float(payment.amount),
                'status': payment.status,
                'payment_method': payment.payment_method,
                'created_at': payment.created_at.isoformat(),
            }
            for payment in recent_payments
        ]
    }
    
    return Response(dashboard_data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def customer_services(request):
    """Get customer services"""
    customer = request.user.customer
    services = Service.objects.filter(customer=customer)
    
    services_data = [
        {
            'id': service.id,
            'service_name': service.service_name,
            'service_type': service.service_type.name,
            'status': service.status,
            'monthly_cost': float(service.monthly_cost),
            'configuration': service.configuration,
            'created_at': service.created_at.isoformat(),
            'updated_at': service.updated_at.isoformat(),
        }
        for service in services
    ]
    
    return Response(services_data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def payment_history(request):
    """Get customer payment history"""
    customer = request.user.customer
    payments = Payment.objects.filter(customer=customer).order_by('-created_at')
    
    payments_data = [
        {
            'id': payment.id,
            'amount': float(payment.amount),
            'currency': payment.currency,
            'status': payment.status,
            'payment_method': payment.payment_method,
            'payment_reference': payment.payment_reference,
            'payment_date': payment.payment_date.isoformat() if payment.payment_date else None,
            'created_at': payment.created_at.isoformat(),
        }
        for payment in payments
    ]
    
    return Response(payments_data)
