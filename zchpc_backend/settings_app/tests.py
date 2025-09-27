from django.test import TestCase
from django.contrib.auth.models import User
from .models import UserSettings

class UserSettingsModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
    
    def test_create_settings(self):
        settings = UserSettings.objects.create(user=self.user)
        self.assertEqual(settings.user, self.user)
        self.assertEqual(settings.theme, 'light')
        self.assertEqual(settings.language, 'en')
        self.assertTrue(settings.show_analytics)
