from django.contrib import admin
from .models import Customer

@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = [
        'user', 'first_name', 'last_name', 'email', 'account_type', 
        'status', 'balance', 'created_at'
    ]
    list_filter = ['account_type', 'status', 'country', 'created_at']
    search_fields = ['first_name', 'last_name', 'email', 'company_name']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Personal Information', {
            'fields': ('user', 'first_name', 'last_name', 'email', 'phone', 'avatar')
        }),
        ('Business Information', {
            'fields': ('account_type', 'company_name', 'company_type', 'industry'),
            'classes': ('collapse',)
        }),
        ('Address', {
            'fields': ('address', 'city', 'country', 'postal_code'),
            'classes': ('collapse',)
        }),
        ('Account Status', {
            'fields': ('status', 'balance', 'newsletter_subscribed', 'terms_accepted')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        })
    )
    ordering = ['-created_at']
    list_per_page = 25
