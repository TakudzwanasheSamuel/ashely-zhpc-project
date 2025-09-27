from django.db import models
from django.contrib.auth.models import User

class UserSettings(models.Model):
    """User settings and preferences"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='user_settings')
    
    # Theme and UI preferences
    theme = models.CharField(max_length=20, choices=[
        ('light', 'Light'),
        ('dark', 'Dark'),
        ('auto', 'Auto'),
    ], default='light')
    
    language = models.CharField(max_length=10, choices=[
        ('en', 'English'),
        ('sn', 'Shona'),
        ('nd', 'Ndebele'),
    ], default='en')
    
    timezone = models.CharField(max_length=50, default='Africa/Harare')
    
    # Dashboard preferences
    dashboard_layout = models.CharField(max_length=20, choices=[
        ('compact', 'Compact'),
        ('comfortable', 'Comfortable'),
        ('spacious', 'Spacious'),
    ], default='comfortable')
    
    show_analytics = models.BooleanField(default=True)
    show_recommendations = models.BooleanField(default=True)
    show_recent_activity = models.BooleanField(default=True)
    
    # Privacy settings
    profile_visibility = models.CharField(max_length=20, choices=[
        ('public', 'Public'),
        ('private', 'Private'),
        ('contacts', 'Contacts Only'),
    ], default='private')
    
    data_sharing = models.BooleanField(default=False)
    analytics_tracking = models.BooleanField(default=True)
    
    # Security settings
    two_factor_enabled = models.BooleanField(default=False)
    login_notifications = models.BooleanField(default=True)
    session_timeout = models.IntegerField(default=30)  # minutes
    
    # Email preferences
    email_digest = models.CharField(max_length=20, choices=[
        ('never', 'Never'),
        ('daily', 'Daily'),
        ('weekly', 'Weekly'),
        ('monthly', 'Monthly'),
    ], default='weekly')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username} - Settings"
