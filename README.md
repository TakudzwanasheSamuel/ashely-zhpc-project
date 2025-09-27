# ZCHPC Self-Service System

## 🎯 Project Overview

The **ZCHPC Self-Service System** is a comprehensive web-based platform developed to modernize and automate the delivery of IT services offered by the Zimbabwe Centre for High Performance Computing (ZCHPC). This system empowers clients to independently request, manage, and track services such as Virtual Machines (VMs), Cloud Hosting, Web Hosting, and Domain Registration through an intuitive web-based interface.

## 🏗️ System Architecture

### **Frontend (Next.js + React)**
- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **State Management**: React Hooks
- **Authentication**: JWT-based

### **Backend (Django + Python)**
- **Framework**: Django 4.2.7
- **Language**: Python 3.9+
- **Database**: SQLite (Development) / MySQL (Production)
- **API**: Django REST Framework
- **Authentication**: JWT with SimpleJWT
- **ML/AI**: Python-based recommendation engine

## 📁 Project Structure

```
ashely-project/
├── 📁 app/                          # Next.js Frontend
│   ├── 📁 auth/                     # Authentication pages
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── 📁 dashboard/                # Customer dashboard
│   ├── 📁 services/                 # Service management
│   ├── layout.tsx
│   └── page.tsx
├── 📁 components/                   # React Components
│   ├── enhanced-dashboard.tsx
│   ├── ml-recommendations.tsx
│   └── 📁 ui/                       # UI Components
├── 📁 zchpc_backend/               # Django Backend
│   ├── 📁 authentication/           # User authentication
│   ├── 📁 customers/                # Customer management
│   ├── 📁 services/                 # Service provisioning
│   ├── 📁 payments/                 # Payment processing
│   ├── 📁 analytics/                # ML & analytics
│   ├── manage.py
│   └── requirements.txt
├── 📁 documentation/               # Project documentation
├── 📁 lib/                         # Utility libraries
├── 📁 public/                      # Static assets
└── README.md
```

## 🚀 Quick Start Guide

### **Prerequisites**
- Node.js 18+ and npm/pnpm
- Python 3.9+
- Git

### **1. Frontend Setup (Next.js)**

```bash
# Navigate to project root
cd ashely-project

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev

# Frontend will be available at http://localhost:3000
```

### **2. Backend Setup (Django)**

```bash
# Navigate to backend directory
cd zchpc_backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Run database migrations
python manage.py migrate

# Create sample data
python create_sample_data.py

# Start Django server
python manage.py runserver

# Backend API will be available at http://localhost:8000
```

### **Backend Server Startup Commands (Quick Reference)**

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

### **3. Test the System**

```bash
# Test API endpoints
python test_api.py

# Test database setup
python setup_database.py
```

## 🎯 Key Features

### **Customer Features**
- ✅ **User Registration & Authentication**
- ✅ **Personalized Dashboard**
- ✅ **Service Request Management**
- ✅ **Payment Processing**
- ✅ **Real-time Analytics**
- ✅ **AI-Powered Recommendations**

### **Service Management**
- ✅ **Virtual Machine Provisioning**
- ✅ **Domain Registration**
- ✅ **Cloud Hosting Services**
- ✅ **Web Hosting Solutions**
- ✅ **Service Status Tracking**

### **Payment Integration**
- ✅ **Paynow Integration** (Zimbabwe)
- ✅ **Bank Transfer Support**
- ✅ **Payment Status Tracking**
- ✅ **Transaction History**

### **Analytics & ML**
- ✅ **Usage Analytics**
- ✅ **Performance Metrics**
- ✅ **Intelligent Recommendations**
- ✅ **Cost Optimization Suggestions**

## 🔧 API Endpoints

### **Authentication**
```
POST /api/auth/register/          # User registration
POST /api/auth/login/             # User login
POST /api/auth/logout/            # User logout
GET  /api/auth/profile/           # Get user profile
PUT  /api/auth/profile/update/    # Update profile
```

### **Customer Dashboard**
```
GET /api/customers/dashboard/     # Dashboard data
GET /api/customers/services/      # Customer services
GET /api/customers/payments/      # Payment history
```

### **Service Management**
```
GET  /api/services/types/         # Available service types
POST /api/services/request/       # Create service request
GET  /api/services/requests/      # List service requests
GET  /api/services/requests/{id}/ # Service request details
```

### **Payment Processing**
```
POST /api/payments/initiate/      # Initiate payment
GET  /api/payments/status/{ref}/  # Check payment status
POST /api/payments/callback/      # Payment gateway callback
GET  /api/payments/history/       # Payment history
```

### **Analytics & ML**
```
GET /api/analytics/insights/      # ML insights
GET /api/analytics/usage/         # Usage analytics
GET /api/analytics/performance/   # Performance metrics
```

## 🗄️ Database Schema

### **Core Models**
- **Customer**: User profiles and account information
- **Service**: Customer services and configurations
- **ServiceType**: Available service definitions
- **ServiceRequest**: Service provisioning requests
- **Payment**: Payment records and transactions
- **UserActivity**: User behavior tracking
- **SystemMetrics**: Performance and usage metrics

### **Database Options**
- **SQLite**: Development (current setup)
- **MySQL**: Production (as per documentation)

## 🔐 Security Features

- **JWT Authentication** with refresh tokens
- **Role-based Access Control**
- **CORS Configuration**
- **Data Encryption**
- **Secure Payment Processing**
- **Input Validation**

## 📊 Sample Data

The system comes with pre-configured sample data:

**Test User:**
- Email: `test@example.com`
- Password: `testpass123`
- Account Type: Business
- Company: Test Company

**Sample Services:**
- Production Web Server ($45/month)
- Virtual Machine with 4 CPU, 8GB RAM

**Sample Payment:**
- Amount: $45.00
- Method: Paynow
- Status: Completed

## 🛠️ Development Tools

### **Frontend Development**
```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Linting
npm run lint
```

### **Backend Development**
```bash
# Django development server
python manage.py runserver

# Database migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Django shell
python manage.py shell
```

### **Database Management**
```bash
# Database setup
python setup_database.py

# Create sample data
python create_sample_data.py

# Test API endpoints
python test_api.py
```

## 🚀 Deployment

### **Frontend Deployment**
- **Platform**: Vercel, Netlify, or any static hosting
- **Build Command**: `npm run build`
- **Output Directory**: `.next`

### **Backend Deployment**
- **Platform**: AWS, DigitalOcean, or any Python hosting
- **Database**: MySQL for production
- **Environment Variables**: Configure in production settings

### **Production Checklist**
- [ ] Configure MySQL database
- [ ] Set up SSL certificates
- [ ] Configure environment variables
- [ ] Set up payment gateway credentials
- [ ] Configure email settings
- [ ] Set up monitoring and logging

## 📚 Documentation

### **Project Documentation**
- `documentation/ZCHPC-Self-Service-System-Documentation.md` - Comprehensive system documentation
- `backend-structure.md` - Backend architecture details
- `DATABASE_SETUP.md` - Database setup guide

### **API Documentation**
- API endpoints are documented in the code
- Test endpoints using `python test_api.py`
- Swagger/OpenAPI documentation can be added

## 🔧 Configuration

### **Frontend Configuration**
- Environment variables in `.env.local`
- API base URL configuration
- Authentication token management

### **Backend Configuration**
- Database settings in `settings.py`
- JWT configuration
- CORS settings
- Payment gateway configuration

## 🧪 Testing

### **Frontend Testing**
```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

### **Backend Testing**
```bash
# Run Django tests
python manage.py test

# Run specific app tests
python manage.py test customers
```

## 🚀 Deployment Checklist

### **Frontend Deployment**
- [ ] Build production bundle
- [ ] Configure environment variables
- [ ] Set up domain and SSL
- [ ] Configure API endpoints

### **Backend Deployment**
- [ ] Set up production database (MySQL)
- [ ] Configure production settings
- [ ] Set up web server (Nginx + Gunicorn)
- [ ] Configure SSL certificates
- [ ] Set up monitoring

## 📞 Support

### **Development Support**
- Check logs for errors
- Use Django debug toolbar
- Test API endpoints
- Verify database connections

### **Common Issues**
1. **Database Connection**: Check database settings
2. **CORS Issues**: Verify CORS configuration
3. **Authentication**: Check JWT token configuration
4. **Payment Integration**: Verify payment gateway settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is developed for the Zimbabwe Centre for High Performance Computing (ZCHPC).

## 🎉 Project Status

### ✅ **Completed Features**
- [x] Frontend UI/UX (Next.js + React)
- [x] Backend API (Django + Python)
- [x] Database Schema (SQLite/MySQL)
- [x] Authentication System (JWT)
- [x] Service Management
- [x] Payment Processing
- [x] Analytics & ML
- [x] Sample Data
- [x] Documentation

### 🚧 **In Progress**
- [ ] Frontend-Backend Integration
- [ ] Production Deployment
- [ ] Performance Optimization

### 📋 **Future Enhancements**
- [ ] Real-time notifications
- [ ] Advanced ML models
- [ ] Mobile app
- [ ] Third-party integrations

---

## 🎯 **Quick Commands Summary**

```bash
# Start Frontend
cd ashely-project && npm run dev

# Start Backend
cd zchpc_backend && python manage.py runserver

# Test API
cd zchpc_backend && python test_api.py

# Database Setup
cd zchpc_backend && python setup_database.py
```

**The ZCHPC Self-Service System is ready for development and testing!** 🚀
