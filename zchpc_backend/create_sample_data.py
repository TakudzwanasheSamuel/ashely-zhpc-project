#!/usr/bin/env python
"""
Script to create sample data for the ZCHPC backend
"""
import os
import sys
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'zchpc_backend.settings')
django.setup()

from django.contrib.auth.models import User
from customers.models import Customer
from services.models import ServiceType, Service
from payments.models import Payment

def create_sample_data():
    """Create sample data for testing"""
    
    # Create service types
    service_types = [
        {
            'name': 'Virtual Machine',
            'description': 'Scalable virtual servers with full root access',
            'base_price': 25.00
        },
        {
            'name': 'Domain Registration',
            'description': 'Register and manage domains with competitive pricing',
            'base_price': 12.00
        },
        {
            'name': 'Cloud Hosting',
            'description': 'High-performance cloud hosting with 99.9% uptime',
            'base_price': 15.00
        },
        {
            'name': 'Web Hosting',
            'description': 'Shared hosting for websites and applications',
            'base_price': 8.00
        }
    ]
    
    for service_type_data in service_types:
        service_type, created = ServiceType.objects.get_or_create(
            name=service_type_data['name'],
            defaults=service_type_data
        )
        if created:
            print(f"Created service type: {service_type.name}")
    
    # Create a sample user and customer
    user, created = User.objects.get_or_create(
        username='testuser',
        defaults={
            'email': 'test@example.com',
            'first_name': 'Test',
            'last_name': 'User',
            'is_active': True
        }
    )
    
    if created:
        user.set_password('testpass123')
        user.save()
        print("Created test user")
    
    # Create customer profile
    customer, created = Customer.objects.get_or_create(
        user=user,
        defaults={
            'first_name': 'Test',
            'last_name': 'User',
            'email': 'test@example.com',
            'account_type': 'business',
            'company_name': 'Test Company',
            'industry': 'technology',
            'status': 'active',
            'balance': 100.00
        }
    )
    
    if created:
        print("Created test customer")
    
    # Create sample services
    vm_service_type = ServiceType.objects.get(name='Virtual Machine')
    service, created = Service.objects.get_or_create(
        customer=customer,
        service_type=vm_service_type,
        service_name='Production Web Server',
        defaults={
            'status': 'active',
            'monthly_cost': 45.00,
            'configuration': {
                'cpu': 4,
                'memory': 8,
                'storage': 200,
                'os': 'ubuntu'
            }
        }
    )
    
    if created:
        print("Created sample service")
    
    # Create sample payment
    payment, created = Payment.objects.get_or_create(
        customer=customer,
        payment_reference='ZCHPC-TEST001',
        defaults={
            'amount': 45.00,
            'payment_method': 'paynow',
            'status': 'completed'
        }
    )
    
    if created:
        print("Created sample payment")
    
    print("\nSample data created successfully!")
    print(f"Test user: {user.username}")
    print(f"Test password: testpass123")
    print(f"Customer: {customer.full_name}")
    print(f"Services: {Service.objects.filter(customer=customer).count()}")
    print(f"Payments: {Payment.objects.filter(customer=customer).count()}")

if __name__ == '__main__':
    create_sample_data()
