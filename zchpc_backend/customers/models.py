from django.db import models
from django.contrib.auth.models import User

class Customer(models.Model):
    """Main customer model matching frontend requirements"""
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    first_name = models.CharField(max_length=255)
    last_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=50, blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    company_name = models.CharField(max_length=255, blank=True)
    company_type = models.CharField(max_length=100, blank=True)
    industry = models.CharField(max_length=100, blank=True)
    address = models.TextField(blank=True)
    city = models.CharField(max_length=100, blank=True)
    country = models.CharField(max_length=100, default='Zimbabwe')
    postal_code = models.CharField(max_length=20, blank=True)
    
    ACCOUNT_TYPES = [
        ('individual', 'Individual'),
        ('business', 'Business'),
    ]
    account_type = models.CharField(max_length=50, choices=ACCOUNT_TYPES, default='individual')
    
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('suspended', 'Suspended'),
        ('pending', 'Pending'),
        ('terminated', 'Terminated'),
    ]
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='active')
    
    balance = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    newsletter_subscribed = models.BooleanField(default=False)
    terms_accepted = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.email})"
    
    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"
