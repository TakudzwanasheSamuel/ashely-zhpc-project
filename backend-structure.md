# ZCHPC Self-Service System - Backend Architecture

## Overview

This document outlines the complete backend architecture needed to support the ZCHPC Self-Service System frontend. The backend will be built using Django (Python framework) with MySQL database, as specified in the project documentation.

## Technology Stack

- **Framework**: Django 4.2+ (Python 3.9+)
- **Database**: MySQL 8.0+
- **Authentication**: Django REST Framework + JWT
- **API**: Django REST Framework (DRF)
- **ML/AI**: Python (scikit-learn, pandas, numpy)
- **Payment Integration**: External API integration
- **File Storage**: Local/Cloud storage for documents
- **Email**: Django Email Backend
- **Caching**: Redis (optional)

## Project Structure

```
zchpc_backend/
├── manage.py
├── requirements.txt
├── zchpc_backend/
│   ├── __init__.py
│   ├── settings/
│   │   ├── __init__.py
│   │   ├── base.py
│   │   ├── development.py
│   │   ├── production.py
│   │   └── testing.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── apps/
│   ├── __init__.py
│   ├── authentication/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── permissions.py
│   ├── customers/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   ├── payments/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── payment_gateways.py
│   ├── analytics/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── ml_models.py
│   │   └── urls.py
│   ├── notifications/
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── email_templates.py
│   │   └── urls.py
│   └── admin_dashboard/
│       ├── __init__.py
│       ├── models.py
│       ├── views.py
│       ├── serializers.py
│       └── urls.py
├── utils/
│   ├── __init__.py
│   ├── validators.py
│   ├── helpers.py
│   ├── email_utils.py
│   └── payment_utils.py
├── static/
├── media/
├── templates/
└── tests/
    ├── __init__.py
    ├── test_authentication.py
    ├── test_customers.py
    ├── test_services.py
    └── test_payments.py
```

## Database Models

### 1. Authentication Models

```python
# apps/authentication/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    """Extended User model for ZCHPC system"""
    phone = models.CharField(max_length=20, blank=True)
    is_verified = models.BooleanField(default=False)
    verification_token = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class UserProfile(models.Model):
    """Extended profile information"""
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    avatar = models.ImageField(upload_to='avatars/', blank=True)
    timezone = models.CharField(max_length=50, default='Africa/Harare')
    language = models.CharField(max_length=10, default='en')
```

### 2. Customer Models

```python
# apps/customers/models.py
from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Customer(models.Model):
    """Main customer model matching frontend requirements"""
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    first_name = models.CharField(max_length=255)
    last_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=50, blank=True)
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
```

### 3. Service Models

```python
# apps/services/models.py
from django.db import models
from apps.customers.models import Customer

class ServiceType(models.Model):
    """Service type definitions"""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField()
    base_price = models.DecimalField(max_digits=10, decimal_places=2)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return self.name

class Service(models.Model):
    """Customer services"""
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='services')
    service_type = models.ForeignKey(ServiceType, on_delete=models.CASCADE)
    service_name = models.CharField(max_length=255)
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('active', 'Active'),
        ('suspended', 'Suspended'),
        ('terminated', 'Terminated'),
    ]
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='pending')
    
    monthly_cost = models.DecimalField(max_digits=10, decimal_places=2)
    configuration = models.JSONField(default=dict, blank=True)  # VM specs, domain details, etc.
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.service_name} - {self.customer.email}"

class ServiceRequest(models.Model):
    """Service provisioning requests"""
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='service_requests')
    service_type = models.ForeignKey(ServiceType, on_delete=models.CASCADE)
    request_details = models.JSONField(default=dict)
    
    STATUS_CHOICES = [
        ('submitted', 'Submitted'),
        ('under_review', 'Under Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
    ]
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='submitted')
    
    admin_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

### 4. Payment Models

```python
# apps/payments/models.py
from django.db import models
from apps.customers.models import Customer
from apps.services.models import Service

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

class PaymentTransaction(models.Model):
    """Detailed payment transaction logs"""
    payment = models.ForeignKey(Payment, on_delete=models.CASCADE, related_name='transactions')
    transaction_type = models.CharField(max_length=50)  # 'payment', 'refund', 'adjustment'
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
```

### 5. Analytics Models

```python
# apps/analytics/models.py
from django.db import models
from apps.customers.models import Customer

class UserActivity(models.Model):
    """Track user dashboard activity"""
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name='activities')
    activity_type = models.CharField(max_length=100)  # 'login', 'service_view', 'payment_made', etc.
    details = models.JSONField(default=dict)
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class SystemMetrics(models.Model):
    """System performance and usage metrics"""
    metric_name = models.CharField(max_length=100)
    metric_value = models.FloatField()
    metric_data = models.JSONField(default=dict)
    recorded_at = models.DateTimeField(auto_now_add=True)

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
```

## API Endpoints

### Authentication Endpoints
```
POST /api/auth/register/          # User registration
POST /api/auth/login/             # User login
POST /api/auth/logout/            # User logout
POST /api/auth/refresh/           # Token refresh
POST /api/auth/verify-email/     # Email verification
POST /api/auth/reset-password/    # Password reset
```

### Customer Endpoints
```
GET    /api/customers/profile/           # Get customer profile
PUT    /api/customers/profile/          # Update customer profile
GET    /api/customers/dashboard/        # Dashboard data
GET    /api/customers/services/         # Customer services
GET    /api/customers/payments/         # Payment history
```

### Service Endpoints
```
GET    /api/services/types/             # Available service types
POST   /api/services/request/            # Create service request
GET    /api/services/requests/          # List service requests
PUT    /api/services/requests/{id}/     # Update service request
DELETE /api/services/requests/{id}/      # Cancel service request
```

### Payment Endpoints
```
POST   /api/payments/initiate/          # Initiate payment
GET    /api/payments/status/{ref}/      # Check payment status
POST   /api/payments/callback/          # Payment gateway callback
GET    /api/payments/history/           # Payment history
```

### Analytics Endpoints
```
GET    /api/analytics/insights/          # ML insights and recommendations
GET    /api/analytics/usage/            # Usage analytics
GET    /api/analytics/performance/       # Performance metrics
```

## Machine Learning Integration

### ML Service Structure
```python
# apps/analytics/ml_models.py
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import KMeans
import joblib

class ServiceRecommendationEngine:
    """ML model for service recommendations"""
    
    def __init__(self):
        self.model = None
        self.is_trained = False
    
    def train_model(self, customer_data, service_data, usage_data):
        """Train recommendation model"""
        # Feature engineering
        features = self._engineer_features(customer_data, service_data, usage_data)
        
        # Train model
        self.model = RandomForestClassifier(n_estimators=100)
        self.model.fit(features, service_data['service_types'])
        
        self.is_trained = True
        return self.model.score(features, service_data['service_types'])
    
    def predict_recommendations(self, customer_profile):
        """Generate service recommendations for customer"""
        if not self.is_trained:
            return self._get_default_recommendations()
        
        features = self._engineer_customer_features(customer_profile)
        predictions = self.model.predict_proba(features)
        
        return self._format_recommendations(predictions)
    
    def _engineer_features(self, customer_data, service_data, usage_data):
        """Feature engineering for ML model"""
        # Implementation details for feature engineering
        pass

class DemandForecastingModel:
    """ML model for service demand forecasting"""
    
    def __init__(self):
        self.model = None
    
    def train_model(self, historical_data):
        """Train demand forecasting model"""
        # Time series analysis and forecasting
        pass
    
    def predict_demand(self, time_horizon):
        """Predict service demand for given time horizon"""
        pass
```

## Payment Gateway Integration

### Payment Gateway Interface
```python
# apps/payments/payment_gateways.py
import requests
from django.conf import settings

class PaynowGateway:
    """Paynow payment gateway integration"""
    
    def __init__(self):
        self.api_url = settings.PAYNOW_API_URL
        self.api_key = settings.PAYNOW_API_KEY
    
    def initiate_payment(self, amount, reference, customer_email):
        """Initiate Paynow payment"""
        payload = {
            'amount': str(amount),
            'reference': reference,
            'email': customer_email,
            'api_key': self.api_key
        }
        
        response = requests.post(f"{self.api_url}/initiate", json=payload)
        return response.json()
    
    def verify_payment(self, payment_reference):
        """Verify payment status"""
        response = requests.get(f"{self.api_url}/status/{payment_reference}")
        return response.json()

class BankTransferGateway:
    """Bank transfer payment processing"""
    
    def generate_payment_details(self, amount, reference):
        """Generate bank transfer details"""
        return {
            'bank_name': 'ZCHPC Bank',
            'account_number': settings.BANK_ACCOUNT_NUMBER,
            'reference': reference,
            'amount': amount,
            'instructions': f"Use reference: {reference}"
        }
```

## Settings Configuration

### Development Settings
```python
# zchpc_backend/settings/development.py
from .base import *

DEBUG = True
ALLOWED_HOSTS = ['localhost', '127.0.0.1']

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'zchpc_dev',
        'USER': 'root',
        'PASSWORD': 'password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}

# Email settings for development
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'

# Payment gateway settings
PAYNOW_API_URL = 'https://sandbox.paynow.co.zw/api'
PAYNOW_API_KEY = 'your_sandbox_api_key'
```

### Production Settings
```python
# zchpc_backend/settings/production.py
from .base import *

DEBUG = False
ALLOWED_HOSTS = ['your-domain.com', 'api.zchpc.co.zw']

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'zchpc_prod',
        'USER': 'zchpc_user',
        'PASSWORD': 'secure_password',
        'HOST': 'your-db-host',
        'PORT': '3306',
    }
}

# Email settings for production
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = 'noreply@zchpc.co.zw'
EMAIL_HOST_PASSWORD = 'email_password'

# Payment gateway settings
PAYNOW_API_URL = 'https://api.paynow.co.zw/api'
PAYNOW_API_KEY = 'your_production_api_key'
```

## Deployment Requirements

### Server Requirements
- **OS**: Ubuntu 20.04+ or CentOS 8+
- **Python**: 3.9+
- **Database**: MySQL 8.0+
- **Web Server**: Nginx + Gunicorn
- **Memory**: Minimum 2GB RAM
- **Storage**: Minimum 20GB SSD

### Environment Variables
```bash
# Database
DB_NAME=zchpc_prod
DB_USER=zchpc_user
DB_PASSWORD=secure_password
DB_HOST=localhost
DB_PORT=3306

# Django
SECRET_KEY=your_secret_key
DEBUG=False
ALLOWED_HOSTS=your-domain.com,api.zchpc.co.zw

# Payment Gateway
PAYNOW_API_URL=https://api.paynow.co.zw/api
PAYNOW_API_KEY=your_api_key

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=noreply@zchpc.co.zw
EMAIL_HOST_PASSWORD=email_password

# Redis (for caching)
REDIS_URL=redis://localhost:6379/0
```

## Security Considerations

### Authentication & Authorization
- JWT token-based authentication
- Role-based access control (RBAC)
- API rate limiting
- CORS configuration

### Data Protection
- Password hashing with bcrypt
- Sensitive data encryption
- SQL injection prevention
- XSS protection

### Payment Security
- PCI DSS compliance considerations
- Secure payment gateway integration
- Payment data encryption
- Audit logging

## Testing Strategy

### Unit Tests
- Model tests for all database models
- API endpoint tests
- Payment gateway tests
- ML model tests

### Integration Tests
- End-to-end user workflows
- Payment processing flows
- Email notification tests
- Database transaction tests

### Performance Tests
- API response time testing
- Database query optimization
- Load testing for concurrent users
- ML model performance testing

## Monitoring & Logging

### Application Monitoring
- Django Debug Toolbar (development)
- Sentry for error tracking
- Performance monitoring with New Relic/DataDog

### Logging Configuration
```python
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'INFO',
            'class': 'logging.FileHandler',
            'filename': 'zchpc.log',
        },
    },
    'loggers': {
        'zchpc': {
            'handlers': ['file'],
            'level': 'INFO',
            'propagate': True,
        },
    },
}
```

## Future Enhancements

### Phase 2 Features
- Real-time notifications with WebSockets
- Advanced ML models for demand forecasting
- Mobile app API endpoints
- Third-party integrations (AWS, Azure)

### Phase 3 Features
- Microservices architecture
- Advanced analytics dashboard
- Automated service provisioning
- AI-powered customer support

---

This backend structure provides a comprehensive foundation for the ZCHPC Self-Service System, supporting all the features demonstrated in the frontend while maintaining security, scalability, and maintainability.
