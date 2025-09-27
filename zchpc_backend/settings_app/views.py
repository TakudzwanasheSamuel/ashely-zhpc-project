from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import UserSettings
from .serializers import UserSettingsSerializer

@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def user_settings(request):
    """Get or update user settings"""
    if request.method == 'GET':
        try:
            settings = UserSettings.objects.get(user=request.user)
            serializer = UserSettingsSerializer(settings)
            return Response(serializer.data)
        except UserSettings.DoesNotExist:
            # Create default settings
            settings = UserSettings.objects.create(user=request.user)
            serializer = UserSettingsSerializer(settings)
            return Response(serializer.data)
    
    elif request.method == 'PUT':
        try:
            settings = UserSettings.objects.get(user=request.user)
        except UserSettings.DoesNotExist:
            settings = UserSettings.objects.create(user=request.user)
        
        serializer = UserSettingsSerializer(settings, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def reset_settings(request):
    """Reset settings to default"""
    try:
        settings = UserSettings.objects.get(user=request.user)
        # Reset to default values
        settings.theme = 'light'
        settings.language = 'en'
        settings.timezone = 'Africa/Harare'
        settings.dashboard_layout = 'comfortable'
        settings.show_analytics = True
        settings.show_recommendations = True
        settings.show_recent_activity = True
        settings.profile_visibility = 'private'
        settings.data_sharing = False
        settings.analytics_tracking = True
        settings.two_factor_enabled = False
        settings.login_notifications = True
        settings.session_timeout = 30
        settings.email_digest = 'weekly'
        settings.save()
        
        serializer = UserSettingsSerializer(settings)
        return Response(serializer.data)
    except UserSettings.DoesNotExist:
        return Response({'error': 'Settings not found'}, status=status.HTTP_404_NOT_FOUND)
