from django.shortcuts import render
from django.contrib.admin.views.decorators import staff_member_required
from django.db.models import Count, Sum, Q
from django.utils import timezone
from datetime import timedelta
from customers.models import Customer
from notifications.models import Notification
from settings_app.models import UserSettings
from services.models import Service
from payments.models import Payment

@staff_member_required
def admin_dashboard(request):
    """Custom admin dashboard with analytics"""
    
    # Get date ranges
    today = timezone.now().date()
    week_ago = today - timedelta(days=7)
    month_ago = today - timedelta(days=30)
    
    # Customer analytics
    total_customers = Customer.objects.count()
    new_customers_week = Customer.objects.filter(created_at__date__gte=week_ago).count()
    new_customers_month = Customer.objects.filter(created_at__date__gte=month_ago).count()
    
    # Customer breakdown by account type
    customers_by_type = Customer.objects.values('account_type').annotate(count=Count('id'))
    
    # Active vs inactive customers
    active_customers = Customer.objects.filter(status='active').count()
    inactive_customers = Customer.objects.filter(status__in=['suspended', 'terminated']).count()
    
    # Notification analytics
    total_notifications = Notification.objects.count()
    unread_notifications = Notification.objects.filter(is_read=False).count()
    notifications_by_type = Notification.objects.values('notification_type').annotate(count=Count('id'))
    
    # Recent notifications
    recent_notifications = Notification.objects.select_related('user').order_by('-created_at')[:10]
    
    # Service analytics
    total_services = Service.objects.count()
    active_services = Service.objects.filter(status='active').count()
    
    # Payment analytics
    total_payments = Payment.objects.count()
    total_revenue = Payment.objects.aggregate(total=Sum('amount'))['total'] or 0
    
    # User settings analytics
    users_with_settings = UserSettings.objects.count()
    theme_preferences = UserSettings.objects.values('theme').annotate(count=Count('id'))
    
    # Recent activity
    recent_customers = Customer.objects.select_related('user').order_by('-created_at')[:5]
    
    context = {
        'title': 'ZCHPC Admin Dashboard',
        'total_customers': total_customers,
        'new_customers_week': new_customers_week,
        'new_customers_month': new_customers_month,
        'customers_by_type': list(customers_by_type),
        'active_customers': active_customers,
        'inactive_customers': inactive_customers,
        'total_notifications': total_notifications,
        'unread_notifications': unread_notifications,
        'notifications_by_type': list(notifications_by_type),
        'recent_notifications': recent_notifications,
        'total_services': total_services,
        'active_services': active_services,
        'total_payments': total_payments,
        'total_revenue': total_revenue,
        'users_with_settings': users_with_settings,
        'theme_preferences': list(theme_preferences),
        'recent_customers': recent_customers,
    }
    
    return render(request, 'admin/dashboard.html', context)

@staff_member_required
def customer_analytics(request):
    """Detailed customer analytics"""
    
    # Customer growth over time
    from django.db.models.functions import TruncDay
    customer_growth = Customer.objects.annotate(
        day=TruncDay('created_at')
    ).values('day').annotate(count=Count('id')).order_by('day')
    
    # Geographic distribution
    geographic_distribution = Customer.objects.values('country').annotate(count=Count('id')).order_by('-count')
    
    # Industry distribution
    industry_distribution = Customer.objects.values('industry').annotate(count=Count('id')).order_by('-count')
    
    context = {
        'title': 'Customer Analytics',
        'customer_growth': list(customer_growth),
        'geographic_distribution': list(geographic_distribution),
        'industry_distribution': list(industry_distribution),
    }
    
    return render(request, 'admin/customer_analytics.html', context)

@staff_member_required
def notification_management(request):
    """Notification management interface"""
    
    notifications = Notification.objects.select_related('user').order_by('-created_at')
    
    # Filter options
    notification_type = request.GET.get('type', '')
    is_read = request.GET.get('read', '')
    
    if notification_type:
        notifications = notifications.filter(notification_type=notification_type)
    if is_read == 'true':
        notifications = notifications.filter(is_read=True)
    elif is_read == 'false':
        notifications = notifications.filter(is_read=False)
    
    context = {
        'title': 'Notification Management',
        'notifications': notifications[:50],  # Limit to 50 for performance
        'notification_types': Notification.NOTIFICATION_TYPE_CHOICES if hasattr(Notification, 'NOTIFICATION_TYPE_CHOICES') else [],
    }
    
    return render(request, 'admin/notification_management.html', context)
