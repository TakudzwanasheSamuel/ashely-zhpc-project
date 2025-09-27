from rest_framework import serializers
from .models import UserSettings

class UserSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserSettings
        fields = [
            'theme', 'language', 'timezone', 'dashboard_layout',
            'show_analytics', 'show_recommendations', 'show_recent_activity',
            'profile_visibility', 'data_sharing', 'analytics_tracking',
            'two_factor_enabled', 'login_notifications', 'session_timeout',
            'email_digest'
        ]
