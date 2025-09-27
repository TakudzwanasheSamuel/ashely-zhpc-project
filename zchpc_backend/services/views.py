from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import ServiceType, Service, ServiceRequest
from customers.models import Customer
import uuid

@api_view(['GET'])
@permission_classes([AllowAny])
def service_types(request):
    """Get available service types"""
    service_types = ServiceType.objects.filter(is_active=True)
    
    types_data = [
        {
            'id': service_type.id,
            'name': service_type.name,
            'description': service_type.description,
            'base_price': float(service_type.base_price),
        }
        for service_type in service_types
    ]
    
    return Response(types_data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_service_request(request):
    """Create a new service request"""
    customer = request.user.customer
    
    try:
        service_type = ServiceType.objects.get(id=request.data.get('service_type_id'))
    except ServiceType.DoesNotExist:
        return Response({'error': 'Service type not found'}, status=status.HTTP_404_NOT_FOUND)
    
    # Create service request
    service_request = ServiceRequest.objects.create(
        customer=customer,
        service_type=service_type,
        request_details=request.data.get('request_details', {}),
        status='submitted'
    )
    
    return Response({
        'message': 'Service request submitted successfully',
        'request_id': service_request.id,
        'status': service_request.status,
        'created_at': service_request.created_at.isoformat(),
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def service_requests(request):
    """Get customer service requests"""
    customer = request.user.customer
    requests = ServiceRequest.objects.filter(customer=customer).order_by('-created_at')
    
    requests_data = [
        {
            'id': req.id,
            'service_type': req.service_type.name,
            'status': req.status,
            'request_details': req.request_details,
            'admin_notes': req.admin_notes,
            'created_at': req.created_at.isoformat(),
            'updated_at': req.updated_at.isoformat(),
        }
        for req in requests
    ]
    
    return Response(requests_data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def service_request_detail(request, request_id):
    """Get specific service request details"""
    try:
        service_request = ServiceRequest.objects.get(id=request_id, customer=request.user.customer)
        
        request_data = {
            'id': service_request.id,
            'service_type': service_request.service_type.name,
            'status': service_request.status,
            'request_details': service_request.request_details,
            'admin_notes': service_request.admin_notes,
            'created_at': service_request.created_at.isoformat(),
            'updated_at': service_request.updated_at.isoformat(),
        }
        
        return Response(request_data)
        
    except ServiceRequest.DoesNotExist:
        return Response({'error': 'Service request not found'}, status=status.HTTP_404_NOT_FOUND)
