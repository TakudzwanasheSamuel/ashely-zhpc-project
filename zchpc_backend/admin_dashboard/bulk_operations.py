from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.contrib.auth.models import User
from customers.models import Customer
from services.models import Service
from notifications.models import Notification
from notifications.views import create_notification
from .serializers import (
    BulkNotificationSerializer, CustomerBulkActionSerializer, 
    ServiceBulkActionSerializer
)

@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_bulk_notification(request):
    """Send bulk notifications to multiple users"""
    serializer = BulkNotificationSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    target_type = data['target_type']
    target_id = data.get('target_id')
    title = data['title']
    message = data['message']
    notification_type = data['notification_type']
    is_important = data['is_important']
    action_url = data.get('action_url')
    
    notifications_created = 0
    
    if target_type == 'all':
        # Send to all users
        users = User.objects.all()
        for user in users:
            create_notification(
                user=user,
                title=title,
                message=message,
                notification_type=notification_type,
                is_important=is_important,
                action_url=action_url
            )
            notifications_created += 1
    
    elif target_type == 'customer':
        # Send to specific customer
        try:
            customer = Customer.objects.get(id=target_id)
            create_notification(
                user=customer.user,
                title=title,
                message=message,
                notification_type=notification_type,
                is_important=is_important,
                action_url=action_url
            )
            notifications_created = 1
        except Customer.DoesNotExist:
            return Response({'error': 'Customer not found'}, status=status.HTTP_404_NOT_FOUND)
    
    elif target_type == 'business':
        # Send to all business customers
        business_customers = Customer.objects.filter(account_type='business')
        for customer in business_customers:
            create_notification(
                user=customer.user,
                title=title,
                message=message,
                notification_type=notification_type,
                is_important=is_important,
                action_url=action_url
            )
            notifications_created += 1
    
    return Response({
        'message': f'Bulk notification sent successfully to {notifications_created} user(s)',
        'notifications_created': notifications_created
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_bulk_customer_action(request):
    """Perform bulk actions on customers"""
    serializer = CustomerBulkActionSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    customer_ids = data['customer_ids']
    action = data['action']
    reason = data.get('reason', '')
    
    customers = Customer.objects.filter(id__in=customer_ids)
    updated_count = 0
    
    for customer in customers:
        old_status = customer.status
        
        if action == 'activate':
            customer.status = 'active'
        elif action == 'suspend':
            customer.status = 'suspended'
        elif action == 'terminate':
            customer.status = 'terminated'
        
        customer.save()
        
        # Create notification for status change
        if old_status != customer.status:
            create_notification(
                user=customer.user,
                title=f"Account {action.title()}d",
                message=f"Your account has been {action}d by an administrator. {reason}",
                notification_type='system',
                is_important=True
            )
            updated_count += 1
    
    return Response({
        'message': f'Bulk customer action completed. {updated_count} customers updated.',
        'updated_count': updated_count
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_bulk_service_action(request):
    """Perform bulk actions on services"""
    serializer = ServiceBulkActionSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    service_ids = data['service_ids']
    action = data['action']
    new_cost = data.get('new_cost')
    reason = data.get('reason', '')
    
    services = Service.objects.filter(id__in=service_ids)
    updated_count = 0
    
    for service in services:
        old_status = service.status
        old_cost = service.monthly_cost
        
        if action == 'activate':
            service.status = 'active'
        elif action == 'suspend':
            service.status = 'suspended'
        elif action == 'terminate':
            service.status = 'terminated'
        elif action == 'update_cost' and new_cost:
            service.monthly_cost = new_cost
        
        service.save()
        
        # Create notification for changes
        if old_status != service.status or old_cost != service.monthly_cost:
            message = f"Your service '{service.service_name}' has been updated."
            if old_status != service.status:
                message += f" Status changed to {service.status}."
            if old_cost != service.monthly_cost:
                message += f" Monthly cost updated to ${service.monthly_cost}."
            if reason:
                message += f" Reason: {reason}"
            
            create_notification(
                user=service.customer.user,
                title="Service Updated",
                message=message,
                notification_type='service',
                action_url='/dashboard'
            )
            updated_count += 1
    
    return Response({
        'message': f'Bulk service action completed. {updated_count} services updated.',
        'updated_count': updated_count
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_system_announcement(request):
    """Send system-wide announcement"""
    title = request.data.get('title')
    message = request.data.get('message')
    announcement_type = request.data.get('type', 'info')
    is_important = request.data.get('is_important', True)
    
    if not title or not message:
        return Response({'error': 'Title and message are required'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Send to all users
    users = User.objects.all()
    notifications_created = 0
    
    for user in users:
        create_notification(
            user=user,
            title=f"System Announcement: {title}",
            message=message,
            notification_type=announcement_type,
            is_important=is_important
        )
        notifications_created += 1
    
    return Response({
        'message': f'System announcement sent to {notifications_created} users',
        'notifications_created': notifications_created
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_business_notification(request):
    """Send notification to all business customers"""
    title = request.data.get('title')
    message = request.data.get('message')
    notification_type = request.data.get('notification_type', 'info')
    is_important = request.data.get('is_important', False)
    
    if not title or not message:
        return Response({'error': 'Title and message are required'}, status=status.HTTP_400_BAD_REQUEST)
    
    business_customers = Customer.objects.filter(account_type='business')
    notifications_created = 0
    
    for customer in business_customers:
        create_notification(
            user=customer.user,
            title=title,
            message=message,
            notification_type=notification_type,
            is_important=is_important
        )
        notifications_created += 1
    
    return Response({
        'message': f'Business notification sent to {notifications_created} business customers',
        'notifications_created': notifications_created
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_notification_templates(request):
    """Get predefined notification templates"""
    templates = [
        {
            'id': 'welcome',
            'title': 'Welcome to ZCHPC',
            'message': 'Welcome to ZCHPC Self-Service System! Your account is now active.',
            'type': 'success'
        },
        {
            'id': 'maintenance',
            'title': 'Scheduled Maintenance',
            'message': 'Scheduled system maintenance will occur. Services may be temporarily unavailable.',
            'type': 'warning'
        },
        {
            'id': 'payment_due',
            'title': 'Payment Due',
            'message': 'Your payment is due. Please update your payment method or make a payment.',
            'type': 'warning'
        },
        {
            'id': 'service_upgrade',
            'title': 'Service Upgrade Available',
            'message': 'New service upgrades are available. Contact support for more information.',
            'type': 'info'
        },
        {
            'id': 'security_alert',
            'title': 'Security Alert',
            'message': 'Important security update. Please review your account security settings.',
            'type': 'error'
        }
    ]
    
    return Response({'templates': templates})
