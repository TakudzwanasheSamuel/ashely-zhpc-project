# ZCHPC Self-Service System - Testing Guide

## 🚀 **Complete Testing Setup**

### **Current Status: Both Servers Should Be Running**

✅ **Backend (Django)**: `http://localhost:8000`
✅ **Frontend (Next.js)**: `http://localhost:3000`

### **Backend Server Startup Commands**

```bash
# Navigate to backend directory
cd zchpc_backend

# Activate virtual environment
venv\Scripts\activate

# Install dependencies (if not already installed)
pip install -r requirements.txt

# Run database migrations (if needed)
python manage.py migrate

# Start the Django development server
python manage.py runserver
```

**Alternative: Start with specific host and port:**
```bash
python manage.py runserver 0.0.0.0:8000
```

**Complete Command Sequence:**
```bash
cd zchpc_backend
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The server will start on `http://127.0.0.1:8000/` or `http://localhost:8000/`.

### **Admin Interface Access**

1. **Access Admin Login:**
   - URL: `http://localhost:3000/admin/login`
   - Username: `admin`
   - Password: `admin123`

2. **Admin Dashboard Features:**
   - Customer Management (activate, suspend, terminate)
   - Service Management (add, edit, delete services)
   - Payment Processing (handle payments, refunds)
   - Notification System (send to all/specific users)
   - System Analytics (real-time statistics)
   - Bulk Operations (manage multiple customers/services)

3. **Admin Demo Mode:**
   - Works without backend connection
   - Shows sample data and functionality
   - All admin actions are simulated
   - Perfect for testing and demonstration

---

## 🧪 **Testing Checklist**

### **1. Backend API Testing**

#### **Test Service Types Endpoint**
```bash
# Open browser or use curl
http://localhost:8000/api/services/types/
```
**Expected Result**: JSON response with service types (VM, Domain, Cloud Hosting, Web Hosting)

#### **Test Authentication Endpoints**
```bash
# Test registration
POST http://localhost:8000/api/auth/register/
{
  "username": "testuser2",
  "email": "test2@example.com",
  "password": "testpass123",
  "password_confirm": "testpass123",
  "first_name": "Test",
  "last_name": "User2",
  "account_type": "business"
}

# Test login
POST http://localhost:8000/api/auth/login/
{
  "email": "test@example.com",
  "password": "testpass123"
}
```

#### **Test Dashboard Endpoint (Requires Authentication)**
```bash
# First get JWT token from login response
# Then use token in Authorization header
GET http://localhost:8000/api/customers/dashboard/
Authorization: Bearer YOUR_JWT_TOKEN
```

### **2. Frontend Testing**

#### **Landing Page**
- Visit: `http://localhost:3000`
- ✅ Should see ZCHPC branding
- ✅ Should see service cards
- ✅ Should see "Get Started" and "Sign In" buttons

#### **Authentication Flow**
1. **Registration**:
   - Click "Get Started"
   - Fill out registration form
   - Submit and verify redirect to dashboard

2. **Login**:
   - Click "Sign In"
   - Use test credentials: `test@example.com` / `testpass123`
   - Verify redirect to dashboard

#### **Dashboard Testing**
- ✅ Should see personalized welcome
- ✅ Should show service statistics
- ✅ Should display recent services
- ✅ Should show payment history

#### **Service Management**
- ✅ Browse available services
- ✅ Create service requests
- ✅ View service status
- ✅ Manage existing services

### **3. Integration Testing**

#### **Frontend-Backend Communication**
1. **API Calls**: Frontend should successfully call backend APIs
2. **Authentication**: JWT tokens should work across both systems
3. **Data Flow**: Dashboard data should load from backend
4. **Error Handling**: Network errors should be handled gracefully

#### **Database Integration**
1. **User Registration**: Should create user and customer records
2. **Service Requests**: Should create service request records
3. **Payments**: Should create payment records
4. **Analytics**: Should track user activities

---

## 🔧 **Quick Test Commands**

### **Backend Testing**
```bash
# Test API endpoints
python test_api.py

# Check database
python manage.py shell
>>> from customers.models import Customer
>>> Customer.objects.count()
>>> Customer.objects.first().full_name

# Check migrations
python manage.py showmigrations
```

### **Frontend Testing**
```bash
# Check if frontend is running
curl http://localhost:3000

# Check for build errors
npm run build

# Run linting
npm run lint
```

---

## 🐛 **Common Issues & Solutions**

### **Backend Issues**

#### **1. Django Server Not Starting**
```bash
# Check if port 8000 is free
netstat -an | findstr :8000

# Try different port
python manage.py runserver 8001
```

#### **2. Database Errors**
```bash
# Reset database
rm db.sqlite3
python manage.py migrate
python create_sample_data.py
```

#### **3. Import Errors**
```bash
# Check virtual environment
venv\Scripts\activate
pip list

# Reinstall requirements
pip install -r requirements.txt
```

### **Frontend Issues**

#### **1. Next.js Server Not Starting**
```bash
# Check if port 3000 is free
netstat -an | findstr :3000

# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

#### **2. API Connection Errors**
- Check if backend is running on port 8000
- Verify CORS settings in Django
- Check network tab in browser dev tools

---

## 📊 **Testing Scenarios**

### **Scenario 1: New User Journey**
1. Visit landing page
2. Click "Get Started"
3. Fill registration form
4. Submit and get redirected to dashboard
5. Browse services
6. Create service request
7. Make payment
8. View service status

### **Scenario 2: Existing User Journey**
1. Visit landing page
2. Click "Sign In"
3. Enter credentials
4. Access dashboard
5. View existing services
6. Create new service request
7. Monitor service status

### **Scenario 3: Service Management**
1. Login to dashboard
2. View active services
3. Check service status
4. View usage analytics
5. Get ML recommendations
6. Manage service settings

---

## 🎯 **Expected Results**

### **Backend API Responses**
```json
// Service Types Response
[
  {
    "id": 1,
    "name": "Virtual Machine",
    "description": "Scalable virtual servers",
    "base_price": 25.00
  }
]

// Dashboard Response
{
  "customer": {
    "id": 1,
    "first_name": "Test",
    "last_name": "User",
    "email": "test@example.com"
  },
  "stats": {
    "active_services": 1,
    "monthly_cost": 45.00
  }
}
```

### **Frontend Behavior**
- ✅ Smooth page transitions
- ✅ Loading states for API calls
- ✅ Error handling and user feedback
- ✅ Responsive design on different screen sizes
- ✅ Real-time updates (if implemented)

---

## 🚀 **Next Steps After Testing**

### **If Everything Works:**
1. **Frontend-Backend Integration**: Update frontend to use real API calls
2. **Production Deployment**: Set up production servers
3. **Database Migration**: Switch to MySQL for production
4. **Payment Integration**: Connect real payment gateways

### **If Issues Found:**
1. **Debug Backend**: Check Django logs and error messages
2. **Debug Frontend**: Check browser console and network tab
3. **Database Issues**: Verify database setup and migrations
4. **Network Issues**: Check CORS and API connectivity

---

## 📞 **Testing Support**

### **Backend Debugging**
```bash
# Django debug mode
python manage.py runserver --settings=zchpc_backend.settings

# Check logs
python manage.py shell
>>> import logging
>>> logging.basicConfig(level=logging.DEBUG)
```

### **Frontend Debugging**
```bash
# Next.js debug mode
DEBUG=* npm run dev

# Check browser console
# Check Network tab for API calls
# Check Application tab for localStorage
```

---

## 🎉 **Success Criteria**

### **✅ Backend Working:**
- Django server running on port 8000
- API endpoints responding correctly
- Database operations working
- Authentication functioning
- Sample data available

### **✅ Frontend Working:**
- Next.js server running on port 3000
- Pages loading correctly
- API calls successful
- User interactions working
- Responsive design functioning

### **✅ Integration Working:**
- Frontend successfully calls backend APIs
- Authentication tokens working
- Data flowing between systems
- Error handling working
- User experience smooth

**Your ZCHPC Self-Service System should now be fully functional for testing!** 🚀
