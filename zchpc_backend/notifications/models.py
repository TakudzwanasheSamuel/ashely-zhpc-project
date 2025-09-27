from django.db import models
from django.contrib.auth.models import User
from customers.models import Customer

class Notification(models.Model):
    """User notifications model"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=255)
    message = models.TextField()
    notification_type = models.CharField(max_length=50, choices=[
        ('info', 'Information'),
        ('success', 'Success'),
        ('warning', 'Warning'),
        ('error', 'Error'),
        ('service', 'Service Update'),
        ('payment', 'Payment Update'),
        ('system', 'System Alert'),
    ], default='info')
    is_read = models.BooleanField(default=False)
    is_important = models.BooleanField(default=False)
    action_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(blank=True, null=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.username} - {self.title}"
    
    def mark_as_read(self):
        from django.utils import timezone
        self.is_read = True
        self.read_at = timezone.now()
        self.save()

class NotificationPreference(models.Model):
    """User notification preferences"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='notification_preferences')
    
    # Email preferences
    email_service_updates = models.BooleanField(default=True)
    email_payment_notifications = models.BooleanField(default=True)
    email_system_alerts = models.BooleanField(default=True)
    email_marketing = models.BooleanField(default=False)
    
    # In-app preferences
    in_app_service_updates = models.BooleanField(default=True)
    in_app_payment_notifications = models.BooleanField(default=True)
    in_app_system_alerts = models.BooleanField(default=True)
    
    # SMS preferences
    sms_critical_alerts = models.BooleanField(default=True)
    sms_payment_confirmations = models.BooleanField(default=False)
    
    # Frequency settings
    digest_frequency = models.CharField(max_length=20, choices=[
        ('immediate', 'Immediate'),
        ('hourly', 'Hourly'),
        ('daily', 'Daily'),
        ('weekly', 'Weekly'),
    ], default='immediate')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username} - Notification Preferences"
