from django.contrib import admin
from django.urls import path
from django.shortcuts import redirect
from django.utils.html import format_html
from django.urls import reverse

class ZCHPCAdminSite(admin.AdminSite):
    site_header = "ZCHPC Self-Service System"
    site_title = "ZCHPC Admin"
    index_title = "System Administration"
    
    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path('dashboard/', self.admin_view(self.dashboard_view), name='dashboard'),
        ]
        return custom_urls + urls
    
    def dashboard_view(self, request):
        """Custom dashboard view"""
        from .views import admin_dashboard
        return admin_dashboard(request)
    
    def index(self, request, extra_context=None):
        """Custom index page with dashboard link"""
        extra_context = extra_context or {}
        extra_context['dashboard_url'] = reverse('admin:dashboard')
        return super().index(request, extra_context)

# Create custom admin site
admin_site = ZCHPCAdminSite(name='zchpc_admin')

# Register models with custom admin site
from django.contrib.auth.models import User, Group
from customers.models import Customer
from notifications.models import Notification, NotificationPreference
from settings_app.models import UserSettings
from services.models import Service, ServiceRequest
from payments.models import Payment

# Register User and Group
admin_site.register(User)
admin_site.register(Group)

# Register Customer with enhanced admin
from customers.admin import CustomerAdmin
admin_site.register(Customer, CustomerAdmin)

# Register other models
from notifications.admin import NotificationAdmin, NotificationPreferenceAdmin
admin_site.register(Notification, NotificationAdmin)
admin_site.register(NotificationPreference, NotificationPreferenceAdmin)

from settings_app.admin import UserSettingsAdmin
admin_site.register(UserSettings, UserSettingsAdmin)
