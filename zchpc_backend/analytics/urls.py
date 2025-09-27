from django.urls import path
from . import views

urlpatterns = [
    path('insights/', views.ml_insights, name='ml_insights'),
    path('usage/', views.usage_analytics, name='usage_analytics'),
    path('performance/', views.performance_metrics, name='performance_metrics'),
]
