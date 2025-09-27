from django.contrib import admin
from .models import UserSettings

@admin.register(UserSettings)
class UserSettingsAdmin(admin.ModelAdmin):
    list_display = ['user', 'theme', 'language', 'dashboard_layout', 'profile_visibility']
    list_filter = ['theme', 'language', 'dashboard_layout', 'profile_visibility']
    search_fields = ['user__username', 'user__email']
