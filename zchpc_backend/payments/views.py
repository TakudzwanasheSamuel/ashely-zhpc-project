from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import Payment, PaymentTransaction
from customers.models import Customer
import uuid
import requests

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def initiate_payment(request):
    """Initiate a payment"""
    customer = request.user.customer
    
    amount = request.data.get('amount')
    payment_method = request.data.get('payment_method', 'paynow')
    service_id = request.data.get('service_id')
    
    if not amount:
        return Response({'error': 'Amount is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Generate unique payment reference
    payment_reference = f"ZCHPC-{uuid.uuid4().hex[:8].upper()}"
    
    # Create payment record
    payment = Payment.objects.create(
        customer=customer,
        amount=amount,
        payment_method=payment_method,
        payment_reference=payment_reference,
        status='pending'
    )
    
    # If Paynow, generate payment URL
    if payment_method == 'paynow':
        payment_url = f"https://paynow.co.zw/payment/{payment_reference}"
    elif payment_method == 'bank_transfer':
        payment_url = f"https://zchpc.co.zw/bank-details/{payment_reference}"
    else:
        payment_url = None
    
    return Response({
        'payment_id': payment.id,
        'payment_reference': payment_reference,
        'amount': float(amount),
        'payment_method': payment_method,
        'payment_url': payment_url,
        'status': payment.status,
        'created_at': payment.created_at.isoformat(),
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def payment_status(request, payment_ref):
    """Check payment status"""
    try:
        payment = Payment.objects.get(payment_reference=payment_ref, customer=request.user.customer)
        
        return Response({
            'payment_id': payment.id,
            'payment_reference': payment.payment_reference,
            'amount': float(payment.amount),
            'status': payment.status,
            'payment_method': payment.payment_method,
            'created_at': payment.created_at.isoformat(),
            'payment_date': payment.payment_date.isoformat() if payment.payment_date else None,
        })
        
    except Payment.DoesNotExist:
        return Response({'error': 'Payment not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
@permission_classes([AllowAny])
def payment_callback(request):
    """Handle payment gateway callbacks"""
    payment_ref = request.data.get('payment_reference')
    status = request.data.get('status')
    external_id = request.data.get('external_payment_id')
    
    try:
        payment = Payment.objects.get(payment_reference=payment_ref)
        
        # Update payment status
        payment.status = status
        if external_id:
            payment.external_payment_id = external_id
        if status == 'completed':
            from django.utils import timezone
            payment.payment_date = timezone.now()
        
        payment.save()
        
        # Create transaction log
        PaymentTransaction.objects.create(
            payment=payment,
            transaction_type='payment',
            amount=payment.amount,
            description=f"Payment {status} via {payment.payment_method}"
        )
        
        return Response({'message': 'Payment status updated successfully'})
        
    except Payment.DoesNotExist:
        return Response({'error': 'Payment not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def payment_history(request):
    """Get customer payment history"""
    customer = request.user.customer
    payments = Payment.objects.filter(customer=customer).order_by('-created_at')
    
    payments_data = [
        {
            'id': payment.id,
            'amount': float(payment.amount),
            'currency': payment.currency,
            'status': payment.status,
            'payment_method': payment.payment_method,
            'payment_reference': payment.payment_reference,
            'payment_date': payment.payment_date.isoformat() if payment.payment_date else None,
            'created_at': payment.created_at.isoformat(),
        }
        for payment in payments
    ]
    
    return Response(payments_data)
