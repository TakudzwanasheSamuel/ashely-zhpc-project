"""
MySQL Database Configuration for ZCHPC Backend
Based on the documentation requirements
"""
from .settings import *

# MySQL Database Configuration
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'zchpc_database',
        'USER': 'zchpc_user',
        'PASSWORD': 'zchpc_password',
        'HOST': 'localhost',
        'PORT': '3306',
        'OPTIONS': {
            'init_command': "SET sql_mode='STRICT_TRANS_TABLES'",
            'charset': 'utf8mb4',
        },
    }
}

# Additional MySQL-specific settings
DATABASE_ROUTERS = []

# Connection pooling (optional)
DATABASES['default']['CONN_MAX_AGE'] = 60

# MySQL-specific timezone
USE_TZ = True
TIME_ZONE = 'Africa/Harare'
