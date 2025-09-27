from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.db.models import Count, Sum, Q
from django.utils import timezone
from datetime import timedelta
from customers.models import Customer
from notifications.models import Notification
from settings_app.models import UserSettings
from services.models import Service
from payments.models import Payment

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_dashboard_stats(request):
    """Get admin dashboard statistics"""
    
    # Get date ranges
    today = timezone.now().date()
    week_ago = today - timedelta(days=7)
    month_ago = today - timedelta(days=30)
    
    # Customer statistics
    total_customers = Customer.objects.count()
    active_customers = Customer.objects.filter(status='active').count()
    new_customers_week = Customer.objects.filter(created_at__date__gte=week_ago).count()
    new_customers_month = Customer.objects.filter(created_at__date__gte=month_ago).count()
    
    # Service statistics
    total_services = Service.objects.count()
    active_services = Service.objects.filter(status='active').count()
    
    # Payment statistics
    total_payments = Payment.objects.count()
    total_revenue = Payment.objects.filter(status='completed').aggregate(
        total=Sum('amount')
    )['total'] or 0
    
    # Notification statistics
    total_notifications = Notification.objects.count()
    unread_notifications = Notification.objects.filter(is_read=False).count()
    
    # Recent activity
    recent_customers = Customer.objects.select_related('user').order_by('-created_at')[:5]
    recent_services = Service.objects.select_related('customer').order_by('-created_at')[:5]
    recent_payments = Payment.objects.select_related('customer').order_by('-created_at')[:5]
    
    return Response({
        'customers': {
            'total': total_customers,
            'active': active_customers,
            'new_week': new_customers_week,
            'new_month': new_customers_month,
        },
        'services': {
            'total': total_services,
            'active': active_services,
        },
        'payments': {
            'total': total_payments,
            'revenue': total_revenue,
        },
        'notifications': {
            'total': total_notifications,
            'unread': unread_notifications,
        },
        'recent_activity': {
            'customers': [
                {
                    'id': c.id,
                    'name': c.full_name,
                    'email': c.email,
                    'status': c.status,
                    'created_at': c.created_at.isoformat(),
                } for c in recent_customers
            ],
            'services': [
                {
                    'id': s.id,
                    'name': s.service_name,
                    'type': s.service_type.name,
                    'status': s.status,
                    'customer_name': s.customer.full_name,
                    'created_at': s.created_at.isoformat(),
                } for s in recent_services
            ],
            'payments': [
                {
                    'id': p.id,
                    'amount': float(p.amount),
                    'status': p.status,
                    'method': p.payment_method,
                    'customer_name': p.customer.full_name,
                    'created_at': p.created_at.isoformat(),
                } for p in recent_payments
            ]
        }
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_customers(request):
    """Get customers list for admin"""
    customers = Customer.objects.select_related('user').all()
    
    # Filtering
    status_filter = request.GET.get('status', 'all')
    if status_filter != 'all':
        customers = customers.filter(status=status_filter)
    
    search = request.GET.get('search', '')
    if search:
        customers = customers.filter(
            Q(first_name__icontains=search) |
            Q(last_name__icontains=search) |
            Q(email__icontains=search) |
            Q(company_name__icontains=search)
        )
    
    # Pagination
    page = int(request.GET.get('page', 1))
    page_size = int(request.GET.get('page_size', 25))
    start = (page - 1) * page_size
    end = start + page_size
    
    customers_page = customers[start:end]
    
    return Response({
        'customers': [
            {
                'id': c.id,
                'firstName': c.first_name,
                'lastName': c.last_name,
                'email': c.email,
                'phone': c.phone,
                'accountType': c.account_type,
                'companyName': c.company_name,
                'status': c.status,
                'balance': float(c.balance),
                'createdAt': c.created_at.isoformat(),
                'lastLogin': c.user.last_login.isoformat() if c.user.last_login else None,
            } for c in customers_page
        ],
        'total': customers.count(),
        'page': page,
        'page_size': page_size,
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_services(request):
    """Get services list for admin"""
    services = Service.objects.select_related('customer', 'service_type').all()
    
    # Filtering
    status_filter = request.GET.get('status', 'all')
    if status_filter != 'all':
        services = services.filter(status=status_filter)
    
    service_type = request.GET.get('type', '')
    if service_type:
        services = services.filter(service_type__name=service_type)
    
    return Response({
        'services': [
            {
                'id': s.id,
                'customerId': s.customer.id,
                'serviceName': s.service_name,
                'serviceType': s.service_type.name,
                'status': s.status,
                'monthlyCost': float(s.monthly_cost),
                'createdAt': s.created_at.isoformat(),
                'customerName': s.customer.full_name,
            } for s in services
        ]
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_payments(request):
    """Get payments list for admin"""
    payments = Payment.objects.select_related('customer').all()
    
    # Filtering
    status_filter = request.GET.get('status', 'all')
    if status_filter != 'all':
        payments = payments.filter(status=status_filter)
    
    return Response({
        'payments': [
            {
                'id': p.id,
                'customerId': p.customer.id,
                'amount': float(p.amount),
                'status': p.status,
                'method': p.payment_method,
                'reference': p.payment_reference,
                'createdAt': p.created_at.isoformat(),
                'customerName': p.customer.full_name,
            } for p in payments
        ]
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_notifications(request):
    """Get notifications list for admin"""
    notifications = Notification.objects.select_related('user').all()
    
    # Filtering
    notification_type = request.GET.get('type', '')
    if notification_type:
        notifications = notifications.filter(notification_type=notification_type)
    
    is_read = request.GET.get('read', '')
    if is_read == 'true':
        notifications = notifications.filter(is_read=True)
    elif is_read == 'false':
        notifications = notifications.filter(is_read=False)
    
    return Response({
        'notifications': [
            {
                'id': n.id,
                'title': n.title,
                'message': n.message,
                'type': n.notification_type,
                'isRead': n.is_read,
                'isImportant': n.is_important,
                'createdAt': n.created_at.isoformat(),
                'userName': n.user.username,
            } for n in notifications
        ]
    })
