# ZCHPC Self-Service System - Application Logic

## 🎯 Overview

This document explains the complete application logic flow of the ZCHPC Self-Service System, from the moment a user lands on the homepage to the completion of their service requests and payments. The system follows a logical progression through authentication, service selection, payment processing, and service management.

## 🏗️ System Architecture Flow

```
Landing Page → Authentication → Dashboard → Service Selection → Payment → Service Provisioning → Management
```

## 📱 Complete User Journey

### **Phase 1: Landing & Discovery**

#### **1.1 Landing Page (`/`)**
**File**: `app/page.tsx`

**User Experience:**
- User visits the ZCHPC Self-Service Portal
- Sees hero section with value proposition
- Views available services (VM, Domain, Cloud Hosting)
- Reviews pricing information

**Application Logic:**
```typescript
// Static content rendering
- Display ZCHPC branding and mission
- Show service cards with pricing
- Present call-to-action buttons
- Render footer with company information
```

**User Actions:**
- Browse services
- Click "Get Started" or "Sign In"
- View service details

**Next Steps:**
- If new user → Registration flow
- If existing user → Login flow
- If browsing → Service catalog

---

### **Phase 2: Authentication**

#### **2.1 User Registration (`/auth/register`)**
**File**: `app/auth/register/page.tsx`

**User Experience:**
- New user clicks "Get Started"
- Fills out registration form
- Selects account type (Individual/Business)
- Provides company information (if business)

**Application Logic:**
```typescript
// Frontend Logic
const handleSubmit = async (formData) => {
  // Validate form data
  // Send POST request to /api/auth/register/
  // Handle response and redirect
}

// Backend Logic (Django)
@api_view(['POST'])
def register(request):
    # Validate user data
    # Create User account
    # Create Customer profile
    # Generate JWT tokens
    # Return success response
```

**Data Flow:**
1. **Frontend**: Collects user information
2. **API Call**: `POST /api/auth/register/`
3. **Backend**: Creates User + Customer records
4. **Response**: JWT tokens + user profile
5. **Frontend**: Stores tokens, redirects to dashboard

**Database Changes:**
- `auth_user` table: New user record
- `customers_customer` table: Customer profile
- `authentication_userprofile` table: Extended profile

#### **2.2 User Login (`/auth/login`)**
**File**: `app/auth/login/page.tsx`

**User Experience:**
- Existing user enters credentials
- System validates and authenticates
- User is redirected to dashboard

**Application Logic:**
```typescript
// Frontend Logic
const handleLogin = async (credentials) => {
  // Send POST to /api/auth/login/
  // Store JWT tokens in localStorage
  // Redirect to dashboard
}

// Backend Logic
@api_view(['POST'])
def login(request):
    # Authenticate user credentials
    # Generate JWT tokens
    # Return user profile + tokens
```

**Authentication Flow:**
1. **Input**: Email + Password
2. **Validation**: Check credentials against database
3. **Token Generation**: Create JWT access + refresh tokens
4. **Response**: User profile + tokens
5. **Storage**: Frontend stores tokens for API calls

---

### **Phase 3: Dashboard & Service Discovery**

#### **3.1 Customer Dashboard (`/dashboard`)**
**File**: `app/dashboard/page.tsx` + `components/enhanced-dashboard.tsx`

**User Experience:**
- Personalized welcome message
- Service statistics and overview
- Recent services and payments
- Quick action buttons

**Application Logic:**
```typescript
// Dashboard Data Loading
useEffect(() => {
  // Fetch customer profile
  // Load service statistics
  // Get recent activities
  // Load payment history
}, [])

// API Calls
GET /api/customers/dashboard/     // Dashboard data
GET /api/customers/services/      // Customer services
GET /api/customers/payments/      // Payment history
```

**Data Aggregation:**
```python
# Backend Logic
def dashboard(request):
    customer = request.user.customer
    
    # Calculate statistics
    services = Service.objects.filter(customer=customer)
    active_services = services.filter(status='active')
    monthly_cost = sum(service.monthly_cost for service in active_services)
    
    # Recent activities
    recent_services = services[:5]
    recent_payments = Payment.objects.filter(customer=customer)[:5]
    
    return Response({
        'customer': customer_data,
        'stats': calculated_stats,
        'recent_services': services_data,
        'recent_payments': payments_data
    })
```

#### **3.2 Service Catalog (`/services/register`)**
**File**: `app/services/register/page.tsx`

**User Experience:**
- Browse available services
- Select service type
- Configure service parameters
- Submit service request

**Application Logic:**
```typescript
// Service Selection Flow
const handleServiceSelection = (serviceType) => {
  // Load service configuration form
  // Show pricing and options
  // Collect user requirements
}

// Service Request Submission
const handleSubmit = async (requestData) => {
  // Validate configuration
  // Submit to /api/services/request/
  // Handle response
}
```

**Service Types Available:**
1. **Virtual Machine**: CPU, RAM, Storage, OS selection
2. **Domain Registration**: Domain name, duration
3. **Cloud Hosting**: Plan selection, features
4. **Web Hosting**: Shared hosting options

---

### **Phase 4: Service Request Processing**

#### **4.1 Service Request Creation**
**Backend Logic:**
```python
@api_view(['POST'])
def create_service_request(request):
    customer = request.user.customer
    service_type = ServiceType.objects.get(id=request.data['service_type_id'])
    
    # Create service request
    service_request = ServiceRequest.objects.create(
        customer=customer,
        service_type=service_type,
        request_details=request.data['request_details'],
        status='submitted'
    )
    
    # Trigger approval workflow
    # Send notifications
    # Return confirmation
```

**Request Lifecycle:**
1. **Submitted**: Initial request created
2. **Under Review**: Admin reviewing request
3. **Approved**: Request approved for provisioning
4. **In Progress**: Service being provisioned
5. **Completed**: Service ready for use

#### **4.2 Service Approval Workflow**
**Admin Process:**
```python
# Admin Dashboard Logic
def review_service_request(request_id):
    service_request = ServiceRequest.objects.get(id=request_id)
    
    # Review request details
    # Check customer eligibility
    # Approve or reject
    # Update status
    # Send notifications
```

---

### **Phase 5: Payment Processing**

#### **5.1 Payment Initiation**
**File**: `components/enhanced-dashboard.tsx` (Payment flow)

**User Experience:**
- User clicks "Pay" button
- Selects payment method (Paynow/Bank Transfer)
- Redirected to payment gateway
- Completes payment

**Application Logic:**
```typescript
// Payment Initiation
const handlePayment = async (serviceId, amount) => {
  // Call /api/payments/initiate/
  // Get payment URL
  // Redirect to payment gateway
}

// Payment Status Checking
const checkPaymentStatus = async (paymentRef) => {
  // Poll /api/payments/status/{ref}/
  // Update UI based on status
}
```

**Backend Payment Logic:**
```python
@api_view(['POST'])
def initiate_payment(request):
    customer = request.user.customer
    amount = request.data['amount']
    payment_method = request.data['payment_method']
    
    # Generate unique payment reference
    payment_reference = f"ZCHPC-{uuid.uuid4().hex[:8].upper()}"
    
    # Create payment record
    payment = Payment.objects.create(
        customer=customer,
        amount=amount,
        payment_method=payment_method,
        payment_reference=payment_reference,
        status='pending'
    )
    
    # Generate payment URL
    if payment_method == 'paynow':
        payment_url = f"https://paynow.co.zw/payment/{payment_reference}"
    elif payment_method == 'bank_transfer':
        payment_url = f"https://zchpc.co.zw/bank-details/{payment_reference}"
    
    return Response({
        'payment_id': payment.id,
        'payment_reference': payment_reference,
        'payment_url': payment_url
    })
```

#### **5.2 Payment Gateway Integration**

**Paynow Integration:**
```python
class PaynowGateway:
    def initiate_payment(self, amount, reference, customer_email):
        payload = {
            'amount': str(amount),
            'reference': reference,
            'email': customer_email,
            'api_key': settings.PAYNOW_API_KEY
        }
        
        response = requests.post(f"{settings.PAYNOW_API_URL}/initiate", json=payload)
        return response.json()
    
    def verify_payment(self, payment_reference):
        response = requests.get(f"{settings.PAYNOW_API_URL}/status/{payment_reference}")
        return response.json()
```

**Bank Transfer Process:**
```python
def generate_bank_details(self, amount, reference):
    return {
        'bank_name': 'ZCHPC Bank',
        'account_number': settings.BANK_ACCOUNT_NUMBER,
        'reference': reference,
        'amount': amount,
        'instructions': f"Use reference: {reference}"
    }
```

#### **5.3 Payment Callback Handling**
**File**: `payments/views.py`

**Payment Gateway Callback:**
```python
@api_view(['POST'])
def payment_callback(request):
    payment_ref = request.data.get('payment_reference')
    status = request.data.get('status')
    external_id = request.data.get('external_payment_id')
    
    # Update payment status
    payment = Payment.objects.get(payment_reference=payment_ref)
    payment.status = status
    payment.external_payment_id = external_id
    
    if status == 'completed':
        payment.payment_date = timezone.now()
        # Trigger service activation
        activate_services_for_payment(payment)
    
    payment.save()
    
    # Create transaction log
    PaymentTransaction.objects.create(
        payment=payment,
        transaction_type='payment',
        amount=payment.amount,
        description=f"Payment {status} via {payment.payment_method}"
    )
```

---

### **Phase 6: Service Provisioning & Management**

#### **6.1 Service Activation**
**Backend Logic:**
```python
def activate_services_for_payment(payment):
    """Activate services after successful payment"""
    customer = payment.customer
    
    # Get pending service requests
    pending_requests = ServiceRequest.objects.filter(
        customer=customer,
        status='approved'
    )
    
    for request in pending_requests:
        # Create active service
        service = Service.objects.create(
            customer=customer,
            service_type=request.service_type,
            service_name=request.request_details.get('service_name'),
            status='active',
            monthly_cost=calculate_service_cost(request),
            configuration=request.request_details
        )
        
        # Update request status
        request.status = 'completed'
        request.save()
        
        # Send activation notification
        send_service_activation_email(customer, service)
```

#### **6.2 Service Management Dashboard**
**File**: `components/enhanced-dashboard.tsx`

**User Experience:**
- View active services
- Monitor service status
- Access service controls
- View usage analytics

**Application Logic:**
```typescript
// Service Management
const loadServices = async () => {
  const response = await fetch('/api/customers/services/', {
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  return response.json();
};

// Service Actions
const handleServiceAction = async (serviceId, action) => {
  // Suspend, resume, or terminate service
  // Update service status
  // Refresh dashboard
};
```

**Service Status Management:**
```python
# Service Status Updates
def update_service_status(service_id, new_status):
    service = Service.objects.get(id=service_id)
    service.status = new_status
    service.save()
    
    # Log status change
    ServiceStatusLog.objects.create(
        service=service,
        old_status=service.status,
        new_status=new_status,
        changed_by=request.user
    )
    
    # Send notification
    send_status_change_notification(service.customer, service)
```

---

### **Phase 7: Analytics & Intelligence**

#### **7.1 ML-Powered Recommendations**
**File**: `components/ml-recommendations.tsx`

**User Experience:**
- Personalized service recommendations
- Usage optimization suggestions
- Cost savings insights
- Performance metrics

**Application Logic:**
```typescript
// ML Insights Loading
useEffect(() => {
  const loadInsights = async () => {
    const insights = await mlService.generateInsights(userProfile, services);
    setInsights(insights);
  };
  loadInsights();
}, [userProfile, services]);
```

**Backend ML Logic:**
```python
@api_view(['GET'])
def ml_insights(request):
    customer = request.user.customer
    
    # Generate recommendations based on profile
    recommendations = []
    
    if customer.account_type == 'business':
        if customer.industry == 'technology':
            recommendations.append({
                'service_type': 'virtual-machine',
                'confidence': 0.85,
                'reason': 'Technology companies need scalable computing',
                'estimated_cost': 45.0,
                'priority': 'high'
            })
    
    # Usage optimization
    optimization_suggestions = analyze_usage_patterns(customer)
    
    # Cost savings analysis
    cost_savings = calculate_potential_savings(customer)
    
    return Response({
        'recommendations': recommendations,
        'usage_optimization': optimization_suggestions,
        'cost_savings': cost_savings,
        'risk_score': calculate_risk_score(customer)
    })
```

#### **7.2 Usage Analytics**
**Backend Analytics:**
```python
@api_view(['GET'])
def usage_analytics(request):
    customer = request.user.customer
    
    # Calculate usage metrics
    services = Service.objects.filter(customer=customer)
    activities = UserActivity.objects.filter(customer=customer)
    
    analytics = {
        'total_services': services.count(),
        'active_services': services.filter(status='active').count(),
        'monthly_spend': sum(service.monthly_cost for service in services.filter(status='active')),
        'login_frequency': activities.filter(activity_type='login').count(),
        'engagement_score': calculate_engagement_score(customer)
    }
    
    return Response(analytics)
```

---

### **Phase 8: Notifications & Communication**

#### **8.1 Email Notifications**
**Backend Notification System:**
```python
def send_service_activation_email(customer, service):
    """Send service activation notification"""
    subject = f"Service Activated: {service.service_name}"
    message = f"""
    Dear {customer.first_name},
    
    Your service '{service.service_name}' has been successfully activated.
    
    Service Details:
    - Type: {service.service_type.name}
    - Monthly Cost: ${service.monthly_cost}
    - Status: {service.status}
    
    You can manage your service from your dashboard.
    """
    
    send_mail(subject, message, 'noreply@zchpc.co.zw', [customer.email])

def send_payment_confirmation(customer, payment):
    """Send payment confirmation"""
    subject = f"Payment Confirmed: {payment.payment_reference}"
    message = f"""
    Payment of ${payment.amount} has been successfully processed.
    Reference: {payment.payment_reference}
    Method: {payment.payment_method}
    """
    
    send_mail(subject, message, 'noreply@zchpc.co.zw', [customer.email])
```

#### **8.2 Real-time Updates**
**Frontend Real-time Logic:**
```typescript
// WebSocket connection for real-time updates
useEffect(() => {
  const ws = new WebSocket('ws://localhost:8000/ws/notifications/');
  
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.type === 'service_update') {
      updateServiceStatus(data.service_id, data.status);
    }
    if (data.type === 'payment_update') {
      updatePaymentStatus(data.payment_id, data.status);
    }
  };
  
  return () => ws.close();
}, []);
```

---

## 🔄 Complete Application Flow Summary

### **1. User Journey Map**
```
Landing Page
    ↓
Authentication (Register/Login)
    ↓
Dashboard (Overview & Statistics)
    ↓
Service Selection & Configuration
    ↓
Service Request Submission
    ↓
Payment Processing
    ↓
Service Provisioning
    ↓
Service Management & Monitoring
    ↓
Analytics & Optimization
```

### **2. Data Flow Architecture**
```
Frontend (React/Next.js)
    ↓ HTTP/API Calls
Backend (Django)
    ↓ Database Queries
Database (SQLite/MySQL)
    ↓ Data Processing
ML/Analytics Engine
    ↓ Insights Generation
Frontend (Real-time Updates)
```

### **3. Key Decision Points**
- **Authentication**: New user vs. returning user
- **Account Type**: Individual vs. Business
- **Service Selection**: Based on user needs and recommendations
- **Payment Method**: Paynow vs. Bank Transfer
- **Service Status**: Active, Suspended, Terminated

### **4. Error Handling & Recovery**
- **Network Errors**: Retry mechanisms and fallbacks
- **Payment Failures**: Clear error messages and retry options
- **Service Issues**: Status updates and support notifications
- **Authentication Errors**: Token refresh and re-login flows

---

## 🎯 **Application Logic Conclusion**

The ZCHPC Self-Service System follows a comprehensive, user-centric flow that guides users from initial discovery through service management. The system's logic is designed to:

1. **Simplify Onboarding**: Easy registration and service discovery
2. **Streamline Payments**: Multiple payment options with clear status tracking
3. **Enable Self-Service**: Complete service management capabilities
4. **Provide Intelligence**: ML-powered recommendations and analytics
5. **Ensure Reliability**: Robust error handling and status updates

The application logic ensures a smooth, professional experience that empowers users to manage their IT infrastructure independently while providing ZCHPC with the tools to deliver exceptional service.

**The system is designed to scale from individual developers to large enterprises, with intelligent features that grow with user needs.** 🚀
