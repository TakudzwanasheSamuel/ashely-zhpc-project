from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.db.models import Q
from customers.models import Customer
from services.models import Service, ServiceType, ServiceRequest
from payments.models import Payment
from notifications.models import Notification, NotificationPreference
from notifications.views import create_notification
from .serializers import (
    CustomerAdminSerializer, ServiceAdminSerializer, 
    PaymentAdminSerializer, NotificationAdminSerializer
)

# Customer Management APIs
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_customers_crud(request):
    """CRUD operations for customers"""
    if request.method == 'GET':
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
        
        serializer = CustomerAdminSerializer(customers, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        # Create new customer
        serializer = CustomerAdminSerializer(data=request.data)
        if serializer.is_valid():
            customer = serializer.save()
            return Response(CustomerAdminSerializer(customer).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_customer_detail(request, customer_id):
    """Individual customer operations"""
    try:
        customer = Customer.objects.get(id=customer_id)
    except Customer.DoesNotExist:
        return Response({'error': 'Customer not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = CustomerAdminSerializer(customer)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = CustomerAdminSerializer(customer, data=request.data, partial=True)
        if serializer.is_valid():
            customer = serializer.save()
            
            # Create notification for customer
            create_notification(
                user=customer.user,
                title="Profile Updated",
                message="Your profile has been updated by an administrator.",
                notification_type='info'
            )
            
            return Response(CustomerAdminSerializer(customer).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        # Soft delete - change status to terminated
        customer.status = 'terminated'
        customer.save()
        
        # Create notification
        create_notification(
            user=customer.user,
            title="Account Terminated",
            message="Your account has been terminated by an administrator.",
            notification_type='error',
            is_important=True
        )
        
        return Response({'message': 'Customer account terminated'})

# Service Management APIs
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_services_crud(request):
    """CRUD operations for services"""
    if request.method == 'GET':
        services = Service.objects.select_related('customer', 'service_type').all()
        
        # Filtering
        status_filter = request.GET.get('status', 'all')
        if status_filter != 'all':
            services = services.filter(status=status_filter)
        
        service_type = request.GET.get('type', '')
        if service_type:
            services = services.filter(service_type__name=service_type)
        
        serializer = ServiceAdminSerializer(services, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        # Create new service for customer
        serializer = ServiceAdminSerializer(data=request.data)
        if serializer.is_valid():
            service = serializer.save()
            
            # Create notification for customer
            create_notification(
                user=service.customer.user,
                title="New Service Added",
                message=f"A new service '{service.service_name}' has been added to your account.",
                notification_type='service',
                action_url='/dashboard'
            )
            
            return Response(ServiceAdminSerializer(service).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_service_detail(request, service_id):
    """Individual service operations"""
    try:
        service = Service.objects.get(id=service_id)
    except Service.DoesNotExist:
        return Response({'error': 'Service not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = ServiceAdminSerializer(service)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        old_status = service.status
        serializer = ServiceAdminSerializer(service, data=request.data, partial=True)
        if serializer.is_valid():
            service = serializer.save()
            
            # Create notification if status changed
            if old_status != service.status:
                create_notification(
                    user=service.customer.user,
                    title="Service Status Updated",
                    message=f"Your service '{service.service_name}' status has been updated to {service.status}.",
                    notification_type='service',
                    action_url='/dashboard'
                )
            
            return Response(ServiceAdminSerializer(service).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        # Create notification before deletion
        create_notification(
            user=service.customer.user,
            title="Service Removed",
            message=f"Your service '{service.service_name}' has been removed by an administrator.",
            notification_type='service',
            is_important=True
        )
        
        service.delete()
        return Response({'message': 'Service deleted successfully'})

# Payment Management APIs
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_payments_crud(request):
    """CRUD operations for payments"""
    if request.method == 'GET':
        payments = Payment.objects.select_related('customer').all()
        
        # Filtering
        status_filter = request.GET.get('status', 'all')
        if status_filter != 'all':
            payments = payments.filter(status=status_filter)
        
        serializer = PaymentAdminSerializer(payments, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        # Create new payment record
        serializer = PaymentAdminSerializer(data=request.data)
        if serializer.is_valid():
            payment = serializer.save()
            
            # Create notification for customer
            create_notification(
                user=payment.customer.user,
                title="Payment Recorded",
                message=f"Payment of ${payment.amount} has been recorded in your account.",
                notification_type='payment'
            )
            
            return Response(PaymentAdminSerializer(payment).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_payment_detail(request, payment_id):
    """Individual payment operations"""
    try:
        payment = Payment.objects.get(id=payment_id)
    except Payment.DoesNotExist:
        return Response({'error': 'Payment not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = PaymentAdminSerializer(payment)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        old_status = payment.status
        serializer = PaymentAdminSerializer(payment, data=request.data, partial=True)
        if serializer.is_valid():
            payment = serializer.save()
            
            # Create notification if status changed
            if old_status != payment.status:
                create_notification(
                    user=payment.customer.user,
                    title="Payment Status Updated",
                    message=f"Your payment of ${payment.amount} status has been updated to {payment.status}.",
                    notification_type='payment'
                )
            
            return Response(PaymentAdminSerializer(payment).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        payment.delete()
        return Response({'message': 'Payment deleted successfully'})

# Notification Management APIs
@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_send_notification(request):
    """Send notification to users"""
    target_type = request.data.get('target_type')  # 'all', 'customer', 'business'
    target_id = request.data.get('target_id')  # specific user ID if targeting individual
    title = request.data.get('title')
    message = request.data.get('message')
    notification_type = request.data.get('notification_type', 'info')
    is_important = request.data.get('is_important', False)
    
    if not title or not message:
        return Response({'error': 'Title and message are required'}, status=status.HTTP_400_BAD_REQUEST)
    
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
                is_important=is_important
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
                is_important=is_important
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
                is_important=is_important
            )
            notifications_created += 1
    
    return Response({
        'message': f'Notification sent successfully to {notifications_created} user(s)',
        'notifications_created': notifications_created
    })

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_notification_detail(request, notification_id):
    """Individual notification operations"""
    try:
        notification = Notification.objects.get(id=notification_id)
    except Notification.DoesNotExist:
        return Response({'error': 'Notification not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = NotificationAdminSerializer(notification)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = NotificationAdminSerializer(notification, data=request.data, partial=True)
        if serializer.is_valid():
            notification = serializer.save()
            return Response(NotificationAdminSerializer(notification).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        notification.delete()
        return Response({'message': 'Notification deleted successfully'})

# Subscription Management APIs
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_subscriptions(request):
    """Manage customer subscriptions"""
    if request.method == 'GET':
        # Get all active services (subscriptions)
        services = Service.objects.filter(status='active').select_related('customer', 'service_type')
        serializer = ServiceAdminSerializer(services, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        # Create new subscription
        serializer = ServiceAdminSerializer(data=request.data)
        if serializer.is_valid():
            service = serializer.save()
            
            # Create notification
            create_notification(
                user=service.customer.user,
                title="New Subscription",
                message=f"You have been subscribed to {service.service_name} service.",
                notification_type='service',
                action_url='/dashboard'
            )
            
            return Response(ServiceAdminSerializer(service).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_subscription_detail(request, subscription_id):
    """Manage individual subscription"""
    try:
        service = Service.objects.get(id=subscription_id)
    except Service.DoesNotExist:
        return Response({'error': 'Subscription not found'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'PUT':
        # Update subscription
        old_status = service.status
        serializer = ServiceAdminSerializer(service, data=request.data, partial=True)
        if serializer.is_valid():
            service = serializer.save()
            
            # Create notification for status changes
            if old_status != service.status:
                create_notification(
                    user=service.customer.user,
                    title="Subscription Updated",
                    message=f"Your subscription to {service.service_name} has been updated.",
                    notification_type='service',
                    action_url='/dashboard'
                )
            
            return Response(ServiceAdminSerializer(service).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        # Cancel subscription
        create_notification(
            user=service.customer.user,
            title="Subscription Cancelled",
            message=f"Your subscription to {service.service_name} has been cancelled.",
            notification_type='service',
            is_important=True
        )
        
        service.status = 'terminated'
        service.save()
        return Response({'message': 'Subscription cancelled successfully'})
