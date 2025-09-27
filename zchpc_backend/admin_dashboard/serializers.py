from rest_framework import serializers
from django.contrib.auth.models import User
from customers.models import Customer
from services.models import Service, ServiceType
from payments.models import Payment
from notifications.models import Notification

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'is_active', 'date_joined', 'last_login']

class CustomerAdminSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    full_name = serializers.ReadOnlyField()
    
    class Meta:
        model = Customer
        fields = [
            'id', 'user', 'first_name', 'last_name', 'email', 'phone', 'avatar',
            'company_name', 'company_type', 'industry', 'address', 'city', 
            'country', 'postal_code', 'account_type', 'status', 'balance',
            'newsletter_subscribed', 'terms_accepted', 'created_at', 'updated_at',
            'full_name'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

class ServiceTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceType
        fields = ['id', 'name', 'description', 'base_price']

class ServiceAdminSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer.full_name', read_only=True)
    customer_email = serializers.CharField(source='customer.email', read_only=True)
    service_type_name = serializers.CharField(source='service_type.name', read_only=True)
    
    class Meta:
        model = Service
        fields = [
            'id', 'customer', 'customer_name', 'customer_email', 'service_type',
            'service_type_name', 'service_name', 'status', 'monthly_cost',
            'configuration', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

class PaymentAdminSerializer(serializers.ModelSerializer):
    customer_name = serializers.CharField(source='customer.full_name', read_only=True)
    customer_email = serializers.CharField(source='customer.email', read_only=True)
    
    class Meta:
        model = Payment
        fields = [
            'id', 'customer', 'customer_name', 'customer_email', 'amount',
            'payment_method', 'payment_reference', 'status', 'description',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

class NotificationAdminSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Notification
        fields = [
            'id', 'user', 'user_name', 'user_email', 'title', 'message',
            'notification_type', 'is_read', 'is_important', 'action_url',
            'created_at', 'read_at'
        ]
        read_only_fields = ['id', 'created_at', 'read_at']

class ServiceTypeAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceType
        fields = ['id', 'name', 'description', 'base_price', 'is_active']
        read_only_fields = ['id']

class BulkNotificationSerializer(serializers.Serializer):
    target_type = serializers.ChoiceField(choices=['all', 'customer', 'business'])
    target_id = serializers.IntegerField(required=False)
    title = serializers.CharField(max_length=255)
    message = serializers.CharField()
    notification_type = serializers.ChoiceField(
        choices=['info', 'success', 'warning', 'error', 'service', 'payment', 'system'],
        default='info'
    )
    is_important = serializers.BooleanField(default=False)
    action_url = serializers.URLField(required=False, allow_blank=True)

class CustomerBulkActionSerializer(serializers.Serializer):
    customer_ids = serializers.ListField(child=serializers.IntegerField())
    action = serializers.ChoiceField(choices=['activate', 'suspend', 'terminate'])
    reason = serializers.CharField(required=False, allow_blank=True)

class ServiceBulkActionSerializer(serializers.Serializer):
    service_ids = serializers.ListField(child=serializers.IntegerField())
    action = serializers.ChoiceField(choices=['activate', 'suspend', 'terminate', 'update_cost'])
    new_cost = serializers.DecimalField(max_digits=10, decimal_places=2, required=False)
    reason = serializers.CharField(required=False, allow_blank=True)
