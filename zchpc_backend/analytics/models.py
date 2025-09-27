from django.db import models
from customers.models import Customer

class UserActivity(models.Model):
    """Track user dashboard activity"""
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='activities')
    activity_type = models.CharField(max_length=100)  # 'login', 'service_view', 'payment_made', etc.
    details = models.JSONField(default=dict)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.customer.email} - {self.activity_type}"

class SystemMetrics(models.Model):
    """System performance and usage metrics"""
    metric_name = models.CharField(max_length=100)
    metric_value = models.FloatField()
    metric_data = models.JSONField(default=dict)
    recorded_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.metric_name}: {self.metric_value}"

class MLModel(models.Model):
    """Machine learning model metadata"""
    name = models.CharField(max_length=100)
    version = models.CharField(max_length=20)
    model_type = models.CharField(max_length=50)  # 'recommendation', 'prediction', 'classification'
    accuracy_score = models.FloatField(null=True, blank=True)
    is_active = models.BooleanField(default=False)
    model_file_path = models.CharField(max_length=500)
    training_data_size = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.name} v{self.version}"
