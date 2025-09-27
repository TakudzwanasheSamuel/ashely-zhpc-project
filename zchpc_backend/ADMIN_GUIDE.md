# ZCHPC Admin Guide

## 🎯 **Admin System Overview**

The ZCHPC Self-Service System includes a comprehensive admin interface for managing users, notifications, settings, and system analytics.

## 🚀 **Admin Access**

### **1. Create Admin User**
```bash
cd zchpc_backend
python manage.py createsuperuser
```

### **2. Access Admin Interface**
- **URL**: `http://localhost:8000/admin/`
- **Login**: Use your superuser credentials
- **Dashboard**: `http://localhost:8000/admin/dashboard/`

## 📊 **Admin Features**

### **1. Enhanced Customer Management**
- **Customer List**: View all customers with filtering and search
- **Customer Details**: Complete customer information with avatar support
- **Account Status**: Manage customer account status (active, suspended, terminated)
- **Business Information**: Manage business account details
- **Address Management**: Customer location and contact information

### **2. Notification Management**
- **Notification Center**: View all system notifications
- **Notification Types**: Filter by type (info, success, warning, error, service, payment, system)
- **User Notifications**: Manage individual user notifications
- **Notification Preferences**: Configure user notification settings
- **Bulk Operations**: Mark multiple notifications as read/unread

### **3. Settings Management**
- **User Settings**: Manage individual user preferences
- **Theme Settings**: User theme preferences (light/dark/auto)
- **Language Settings**: User language preferences
- **Privacy Settings**: Data sharing and analytics preferences
- **Security Settings**: Two-factor authentication and session management

### **4. Analytics Dashboard**
- **Customer Analytics**: User growth, account types, geographic distribution
- **Service Analytics**: Service usage, performance metrics
- **Payment Analytics**: Revenue tracking, payment methods
- **Notification Analytics**: Notification delivery, user engagement
- **System Metrics**: Performance, usage patterns

## 🔧 **Admin Operations**

### **Customer Management**
```python
# View all customers
Customer.objects.all()

# Filter by account type
Customer.objects.filter(account_type='business')

# Filter by status
Customer.objects.filter(status='active')

# Search customers
Customer.objects.filter(first_name__icontains='John')
```

### **Notification Management**
```python
# Create system notification
from notifications.views import create_notification
create_notification(
    user=user,
    title="System Maintenance",
    message="Scheduled maintenance tonight",
    notification_type='system',
    is_important=True
)

# Get unread notifications
unread = Notification.objects.filter(is_read=False)

# Mark notifications as read
Notification.objects.filter(user=user).update(is_read=True)
```

### **Settings Management**
```python
# Get user settings
settings = UserSettings.objects.get(user=user)

# Update theme preference
settings.theme = 'dark'
settings.save()

# Get notification preferences
prefs = NotificationPreference.objects.get(user=user)
prefs.email_service_updates = True
prefs.save()
```

## 📈 **Analytics & Reporting**

### **Key Metrics**
- **Total Customers**: Count of all registered users
- **Active Customers**: Users with active status
- **New Customers**: Users registered in the last week/month
- **Service Usage**: Active services and usage patterns
- **Revenue**: Total payments and revenue trends
- **Notifications**: Notification delivery and engagement rates

### **Customer Analytics**
- **Account Type Distribution**: Individual vs Business accounts
- **Geographic Distribution**: Customer locations
- **Industry Distribution**: Business industry breakdown
- **Growth Trends**: Customer registration over time

### **System Analytics**
- **User Engagement**: Login frequency, feature usage
- **Performance Metrics**: System response times, error rates
- **Feature Adoption**: New feature usage rates
- **User Satisfaction**: Feedback and rating analysis

## 🛠️ **Admin Tools**

### **1. Admin Management Script**
```bash
python admin_management.py
```

**Features:**
- Create superuser accounts
- Generate sample admin data
- View system statistics
- Manage admin operations

### **2. Database Management**
```bash
# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Load sample data
python create_sample_data.py
```

### **3. Custom Admin Commands**
```bash
# Create sample notifications
python manage.py shell
>>> from admin_management import create_sample_admin_data
>>> create_sample_admin_data()
```

## 🔐 **Security & Permissions**

### **Admin Permissions**
- **Superuser**: Full system access
- **Staff**: Limited admin access
- **Regular Users**: No admin access

### **Security Features**
- **Authentication**: JWT-based admin authentication
- **Authorization**: Role-based access control
- **Audit Logging**: Admin action tracking
- **Data Protection**: Secure data handling

## 📱 **Admin Interface Features**

### **Dashboard**
- **Real-time Statistics**: Live system metrics
- **Quick Actions**: Common admin operations
- **Recent Activity**: Latest system events
- **Alert System**: Important notifications

### **Customer Management**
- **Advanced Filtering**: Multiple filter options
- **Bulk Operations**: Mass customer updates
- **Export Functions**: Data export capabilities
- **Search Functionality**: Advanced search features

### **Notification Center**
- **Notification Queue**: Pending notifications
- **Delivery Status**: Notification delivery tracking
- **User Preferences**: Notification setting management
- **Template Management**: Notification templates

## 🚀 **Best Practices**

### **1. Regular Maintenance**
- Monitor system performance
- Review user feedback
- Update notification templates
- Clean up old data

### **2. User Management**
- Regularly review customer accounts
- Monitor suspicious activity
- Update user permissions
- Handle account issues

### **3. System Monitoring**
- Track key metrics
- Monitor error rates
- Review performance logs
- Update system settings

## 📞 **Support & Troubleshooting**

### **Common Issues**
1. **Admin Access**: Ensure superuser account exists
2. **Permissions**: Check user role assignments
3. **Data Issues**: Verify database migrations
4. **Performance**: Monitor system resources

### **Debug Commands**
```bash
# Check admin access
python manage.py shell
>>> from django.contrib.auth.models import User
>>> User.objects.filter(is_superuser=True)

# Check notifications
>>> from notifications.models import Notification
>>> Notification.objects.count()

# Check settings
>>> from settings_app.models import UserSettings
>>> UserSettings.objects.count()
```

## 🎯 **Admin Workflow**

### **Daily Tasks**
1. Review system dashboard
2. Check for alerts/notifications
3. Monitor user activity
4. Review system performance

### **Weekly Tasks**
1. Analyze user growth
2. Review notification effectiveness
3. Update system settings
4. Generate reports

### **Monthly Tasks**
1. Comprehensive system review
2. User feedback analysis
3. Performance optimization
4. Security audit

---

## 🎉 **Admin System Ready!**

The ZCHPC admin system provides comprehensive management capabilities for:
- ✅ **User Management**: Complete customer lifecycle management
- ✅ **Notification System**: Advanced notification management
- ✅ **Settings Control**: User preference management
- ✅ **Analytics**: Comprehensive system analytics
- ✅ **Security**: Robust admin security features

**Access your admin interface at: `http://localhost:8000/admin/`**
