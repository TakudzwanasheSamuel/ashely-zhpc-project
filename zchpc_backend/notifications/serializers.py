from rest_framework import serializers
from .models import Notification, NotificationPreference

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = [
            'id', 'title', 'message', 'notification_type', 
            'is_read', 'is_important', 'action_url', 
            'created_at', 'read_at'
        ]
        read_only_fields = ['id', 'created_at', 'read_at']

class NotificationPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = NotificationPreference
        fields = [
            'email_service_updates', 'email_payment_notifications', 
            'email_system_alerts', 'email_marketing',
            'in_app_service_updates', 'in_app_payment_notifications', 
            'in_app_system_alerts',
            'sms_critical_alerts', 'sms_payment_confirmations',
            'digest_frequency'
        ]
