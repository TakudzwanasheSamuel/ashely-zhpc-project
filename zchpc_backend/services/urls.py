from django.urls import path
from . import views

urlpatterns = [
    path('types/', views.service_types, name='service_types'),
    path('request/', views.create_service_request, name='create_service_request'),
    path('requests/', views.service_requests, name='service_requests'),
    path('requests/<int:request_id>/', views.service_request_detail, name='service_request_detail'),
]
