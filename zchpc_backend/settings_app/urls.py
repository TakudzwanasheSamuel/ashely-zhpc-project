from django.urls import path
from . import views

urlpatterns = [
    path('', views.user_settings, name='user_settings'),
    path('reset/', views.reset_settings, name='reset_settings'),
]
