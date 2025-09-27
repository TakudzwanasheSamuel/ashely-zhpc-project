from django.urls import path
from . import views

urlpatterns = [
    path('dashboard/', views.dashboard, name='dashboard'),
    path('services/', views.customer_services, name='customer_services'),
    path('payments/', views.payment_history, name='payment_history'),
]
