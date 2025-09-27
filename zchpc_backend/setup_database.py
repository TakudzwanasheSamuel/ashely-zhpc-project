#!/usr/bin/env python
"""
Database Setup Script for ZCHPC Backend
Supports both SQLite (development) and MySQL (production)
"""
import os
import sys
import django
from pathlib import Path

def setup_sqlite():
    """Setup SQLite database for development"""
    print("Setting up SQLite database for development...")
    
    # Use default settings (SQLite)
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'zchpc_backend.settings')
    django.setup()
    
    from django.core.management import execute_from_command_line
    
    # Run migrations
    execute_from_command_line(['manage.py', 'migrate'])
    
    # Create sample data
    from create_sample_data import create_sample_data
    create_sample_data()
    
    print("✅ SQLite database setup complete!")
    print("Database file: db.sqlite3")
    print("You can now run: python manage.py runserver")

def setup_mysql():
    """Setup MySQL database for production"""
    print("Setting up MySQL database for production...")
    
    # Check if MySQL is available
    try:
        import mysqlclient
        print("✅ MySQL client found")
    except ImportError:
        print("❌ MySQL client not found. Installing...")
        os.system("pip install mysqlclient")
    
    # Use MySQL settings
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'zchpc_backend.settings_mysql')
    django.setup()
    
    from django.core.management import execute_from_command_line
    
    # Run migrations
    execute_from_command_line(['manage.py', 'migrate'])
    
    # Create sample data
    from create_sample_data import create_sample_data
    create_sample_data()
    
    print("✅ MySQL database setup complete!")
    print("Database: zchpc_database")
    print("You can now run: python manage.py runserver")

def create_mysql_database():
    """Create MySQL database and user"""
    print("Creating MySQL database and user...")
    
    mysql_commands = [
        "CREATE DATABASE IF NOT EXISTS zchpc_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;",
        "CREATE USER IF NOT EXISTS 'zchpc_user'@'localhost' IDENTIFIED BY 'zchpc_password';",
        "GRANT ALL PRIVILEGES ON zchpc_database.* TO 'zchpc_user'@'localhost';",
        "FLUSH PRIVILEGES;"
    ]
    
    print("Run these MySQL commands as root:")
    print("=" * 50)
    for cmd in mysql_commands:
        print(f"mysql -u root -p -e \"{cmd}\"")
    print("=" * 50)
    
    print("\nOr connect to MySQL and run:")
    for cmd in mysql_commands:
        print(cmd)

def show_database_info():
    """Show current database information"""
    print("ZCHPC Database Information")
    print("=" * 40)
    
    # Check current database
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'zchpc_backend.settings')
    django.setup()
    
    from django.conf import settings
    db_config = settings.DATABASES['default']
    
    print(f"Current Database: {db_config['ENGINE']}")
    print(f"Database Name: {db_config['NAME']}")
    print(f"Host: {db_config.get('HOST', 'localhost')}")
    print(f"Port: {db_config.get('PORT', 'default')}")
    
    # Check if database exists
    try:
        from django.db import connection
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            print("✅ Database connection successful")
    except Exception as e:
        print(f"❌ Database connection failed: {e}")

def main():
    """Main database setup function"""
    print("ZCHPC Database Setup")
    print("=" * 30)
    print("1. SQLite (Development)")
    print("2. MySQL (Production)")
    print("3. Show current database info")
    print("4. Create MySQL database")
    
    choice = input("\nSelect option (1-4): ").strip()
    
    if choice == "1":
        setup_sqlite()
    elif choice == "2":
        setup_mysql()
    elif choice == "3":
        show_database_info()
    elif choice == "4":
        create_mysql_database()
    else:
        print("Invalid choice")

if __name__ == '__main__':
    main()
