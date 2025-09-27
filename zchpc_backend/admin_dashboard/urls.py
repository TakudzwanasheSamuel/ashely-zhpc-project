from django.urls import path
from . import views, api_views, crud_views, bulk_operations

urlpatterns = [
    # Web views
    path('', views.admin_dashboard, name='admin_dashboard'),
    path('customer-analytics/', views.customer_analytics, name='customer_analytics'),
    path('notification-management/', views.notification_management, name='notification_management'),
    
    # API endpoints
    path('api/stats/', api_views.admin_dashboard_stats, name='admin_dashboard_stats'),
    path('api/customers/', api_views.admin_customers, name='admin_customers'),
    path('api/services/', api_views.admin_services, name='admin_services'),
    path('api/payments/', api_views.admin_payments, name='admin_payments'),
    path('api/notifications/', api_views.admin_notifications, name='admin_notifications'),
    
    # CRUD operations
    path('api/customers/crud/', crud_views.admin_customers_crud, name='admin_customers_crud'),
    path('api/customers/<int:customer_id>/', crud_views.admin_customer_detail, name='admin_customer_detail'),
    path('api/services/crud/', crud_views.admin_services_crud, name='admin_services_crud'),
    path('api/services/<int:service_id>/', crud_views.admin_service_detail, name='admin_service_detail'),
    path('api/payments/crud/', crud_views.admin_payments_crud, name='admin_payments_crud'),
    path('api/payments/<int:payment_id>/', crud_views.admin_payment_detail, name='admin_payment_detail'),
    path('api/notifications/send/', crud_views.admin_send_notification, name='admin_send_notification'),
    path('api/notifications/<int:notification_id>/', crud_views.admin_notification_detail, name='admin_notification_detail'),
    
    # Subscription management
    path('api/subscriptions/', crud_views.admin_subscriptions, name='admin_subscriptions'),
    path('api/subscriptions/<int:subscription_id>/', crud_views.admin_subscription_detail, name='admin_subscription_detail'),
    
    # Bulk operations
    path('api/bulk/notifications/', bulk_operations.admin_bulk_notification, name='admin_bulk_notification'),
    path('api/bulk/customers/', bulk_operations.admin_bulk_customer_action, name='admin_bulk_customer_action'),
    path('api/bulk/services/', bulk_operations.admin_bulk_service_action, name='admin_bulk_service_action'),
    path('api/announcements/', bulk_operations.admin_system_announcement, name='admin_system_announcement'),
    path('api/business-notifications/', bulk_operations.admin_business_notification, name='admin_business_notification'),
    path('api/notification-templates/', bulk_operations.admin_notification_templates, name='admin_notification_templates'),
]
