from django.db import models
from customers.models import Customer
from services.models import Service

class Payment(models.Model):
    """Payment records"""
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='payments')
    service = models.ForeignKey(Service, on_delete=models.CASCADE, null=True, blank=True)
    
    PAYMENT_METHODS = [
        ('paynow', 'Paynow'),
        ('bank_transfer', 'Bank Transfer'),
        ('cash', 'Cash'),
        ('card', 'Credit/Debit Card'),
    ]
    payment_method = models.CharField(max_length=50, choices=PAYMENT_METHODS)
    
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=3, default='USD')
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='pending')
    
    payment_reference = models.CharField(max_length=100, unique=True)
    external_payment_id = models.CharField(max_length=100, blank=True)
    
    payment_date = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.customer.email} - ${self.amount} ({self.status})"

class PaymentTransaction(models.Model):
    """Detailed payment transaction logs"""
    payment = models.ForeignKey(Payment, on_delete=models.CASCADE, related_name='transactions')
    transaction_type = models.CharField(max_length=50)  # 'payment', 'refund', 'adjustment'
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.payment.payment_reference} - {self.transaction_type}"
