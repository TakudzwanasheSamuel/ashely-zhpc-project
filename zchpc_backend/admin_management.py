#!/usr/bin/env python
"""
ZCHPC Admin Management Script
Provides utilities for admin operations
"""

import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'zchpc_backend.settings')
django.setup()

from django.contrib.auth.models import User
from customers.models import Customer
from notifications.models import Notification, NotificationPreference
from settings_app.models import UserSettings

def create_superuser():
    """Create a superuser for admin access"""
    username = input("Enter admin username: ")
    email = input("Enter admin email: ")
    password = input("Enter admin password: ")
    
    if User.objects.filter(username=username).exists():
        print(f"User {username} already exists!")
        return
    
    user = User.objects.create_superuser(username, email, password)
    print(f"Superuser {username} created successfully!")

def create_sample_admin_data():
    """Create sample data for admin testing"""
    
    # Create sample notifications
    notifications = [
        {
            'title': 'System Maintenance Scheduled',
            'message': 'Scheduled maintenance will occur on Sunday from 2:00 AM to 4:00 AM.',
            'notification_type': 'system',
            'is_important': True
        },
        {
            'title': 'New Feature Released',
            'message': 'We have released new AI-powered recommendations for your services.',
            'notification_type': 'info',
            'is_important': False
        },
        {
            'title': 'Security Alert',
            'message': 'Multiple failed login attempts detected. Please review your account security.',
            'notification_type': 'error',
            'is_important': True
        }
    ]
    
    # Get first user to create notifications for
    user = User.objects.first()
    if user:
        for notif_data in notifications:
            Notification.objects.create(user=user, **notif_data)
        print("Sample notifications created!")
    
    # Create sample user settings
    for user in User.objects.all()[:5]:  # First 5 users
        if not UserSettings.objects.filter(user=user).exists():
            UserSettings.objects.create(user=user)
        if not NotificationPreference.objects.filter(user=user).exists():
            NotificationPreference.objects.create(user=user)
    
    print("Sample user settings created!")

def show_admin_stats():
    """Show admin statistics"""
    print("\n=== ZCHPC Admin Statistics ===")
    print(f"Total Users: {User.objects.count()}")
    print(f"Total Customers: {Customer.objects.count()}")
    print(f"Active Customers: {Customer.objects.filter(status='active').count()}")
    print(f"Total Notifications: {Notification.objects.count()}")
    print(f"Unread Notifications: {Notification.objects.filter(is_read=False).count()}")
    print(f"Users with Settings: {UserSettings.objects.count()}")
    print(f"Users with Notification Preferences: {NotificationPreference.objects.count()}")

def main():
    """Main admin management interface"""
    while True:
        print("\n=== ZCHPC Admin Management ===")
        print("1. Create Superuser")
        print("2. Create Sample Admin Data")
        print("3. Show Statistics")
        print("4. Exit")
        
        choice = input("\nEnter your choice (1-4): ")
        
        if choice == '1':
            create_superuser()
        elif choice == '2':
            create_sample_admin_data()
        elif choice == '3':
            show_admin_stats()
        elif choice == '4':
            print("Goodbye!")
            break
        else:
            print("Invalid choice. Please try again.")

if __name__ == '__main__':
    main()
