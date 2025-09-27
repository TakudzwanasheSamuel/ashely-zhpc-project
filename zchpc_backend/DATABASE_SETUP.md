# ZCHPC Database Setup Guide

## Overview

The ZCHPC Self-Service System supports both SQLite (development) and MySQL (production) databases as specified in the documentation.

## Current Database Status

### ✅ **SQLite (Development) - Currently Active**
- **Database File**: `db.sqlite3`
- **Status**: ✅ Working with sample data
- **Migrations**: ✅ All applied
- **Sample Data**: ✅ Created (test user, services, payments)

## Database Options

### 1. SQLite (Development) - **Currently Active**

**Advantages:**
- ✅ No installation required
- ✅ Perfect for development and testing
- ✅ All data stored in single file
- ✅ Easy to backup and share

**Current Configuration:**
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
```

**Status:** ✅ **Working and ready to use**

### 2. MySQL (Production) - **Available**

**Advantages:**
- ✅ Production-ready
- ✅ Better performance for large datasets
- ✅ Concurrent user support
- ✅ Matches documentation requirements

**Configuration:**
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'zchpc_database',
        'USER': 'zchpc_user',
        'PASSWORD': 'zchpc_password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

## Database Schema

### **Tables Created:**
- ✅ `customers_customer` - Customer profiles
- ✅ `services_servicetype` - Service type definitions
- ✅ `services_service` - Customer services
- ✅ `services_servicerequest` - Service requests
- ✅ `payments_payment` - Payment records
- ✅ `payments_paymenttransaction` - Payment transactions
- ✅ `analytics_useractivity` - User activity tracking
- ✅ `analytics_systemmetrics` - System metrics
- ✅ `analytics_mlmodel` - ML model metadata

### **Sample Data Available:**
- ✅ Test user: `testuser` / `testpass123`
- ✅ Service types: Virtual Machine, Domain Registration, Cloud Hosting, Web Hosting
- ✅ Sample service: Production Web Server
- ✅ Sample payment: $45.00 via Paynow

## Quick Start Commands

### **Current Setup (SQLite)**
```bash
# Start the server (already working)
python manage.py runserver

# Test the API
python test_api.py
```

### **Switch to MySQL**
```bash
# Run database setup
python setup_database.py

# Select option 2 for MySQL
# Follow the MySQL setup instructions
```

## Database Management

### **View Current Data**
```bash
# Access Django shell
python manage.py shell

# View customers
from customers.models import Customer
Customer.objects.all()

# View services
from services.models import Service
Service.objects.all()

# View payments
from payments.models import Payment
Payment.objects.all()
```

### **Create Admin User**
```bash
python manage.py createsuperuser
```

### **Reset Database**
```bash
# Delete database file (SQLite)
rm db.sqlite3

# Recreate database
python manage.py migrate
python create_sample_data.py
```

## Production Database Setup

### **MySQL Installation (Windows)**
1. Download MySQL Community Server
2. Install with default settings
3. Set root password
4. Run the setup script

### **MySQL Commands**
```sql
-- Create database
CREATE DATABASE zchpc_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user
CREATE USER 'zchpc_user'@'localhost' IDENTIFIED BY 'zchpc_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON zchpc_database.* TO 'zchpc_user'@'localhost';
FLUSH PRIVILEGES;
```

### **Environment Variables**
```bash
# For production
export DJANGO_SETTINGS_MODULE=zchpc_backend.settings_mysql
```

## Database Backup & Restore

### **SQLite Backup**
```bash
# Backup
cp db.sqlite3 backup_$(date +%Y%m%d).sqlite3

# Restore
cp backup_20250127.sqlite3 db.sqlite3
```

### **MySQL Backup**
```bash
# Backup
mysqldump -u zchpc_user -p zchpc_database > backup.sql

# Restore
mysql -u zchpc_user -p zchpc_database < backup.sql
```

## Troubleshooting

### **Common Issues:**

1. **SQLite not found**
   - Solution: SQLite is included with Python, no installation needed

2. **MySQL connection failed**
   - Check MySQL service is running
   - Verify credentials in settings
   - Ensure database exists

3. **Migration errors**
   - Run: `python manage.py migrate --fake-initial`
   - Or reset: `rm db.sqlite3 && python manage.py migrate`

### **Database Status Check**
```bash
# Check migrations
python manage.py showmigrations

# Check database connection
python manage.py dbshell

# Test API endpoints
python test_api.py
```

## Next Steps

1. **For Development**: Continue with SQLite (current setup)
2. **For Production**: Switch to MySQL using the setup script
3. **For Deployment**: Configure production database settings

The database is ready and working! 🎉
