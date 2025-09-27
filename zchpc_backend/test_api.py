#!/usr/bin/env python
"""
Test script for ZCHPC API endpoints
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_service_types():
    """Test service types endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/api/services/types/")
        print(f"Service Types Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Found {len(data)} service types")
            for service in data:
                print(f"  - {service['name']}: ${service['base_price']}")
        return response.status_code == 200
    except Exception as e:
        print(f"Error testing service types: {e}")
        return False

def test_login():
    """Test login endpoint"""
    try:
        login_data = {
            "email": "test@example.com",
            "password": "testpass123"
        }
        response = requests.post(f"{BASE_URL}/api/auth/login/", json=login_data)
        print(f"Login Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Login successful for: {data['user']['email']}")
            return data.get('tokens', {}).get('access')
        return None
    except Exception as e:
        print(f"Error testing login: {e}")
        return None

def test_dashboard(access_token):
    """Test dashboard endpoint"""
    try:
        headers = {"Authorization": f"Bearer {access_token}"}
        response = requests.get(f"{BASE_URL}/api/customers/dashboard/", headers=headers)
        print(f"Dashboard Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Customer: {data['customer']['first_name']} {data['customer']['last_name']}")
            print(f"Active Services: {data['stats']['active_services']}")
            print(f"Monthly Cost: ${data['stats']['monthly_cost']}")
        return response.status_code == 200
    except Exception as e:
        print(f"Error testing dashboard: {e}")
        return False

def test_analytics(access_token):
    """Test analytics endpoint"""
    try:
        headers = {"Authorization": f"Bearer {access_token}"}
        response = requests.get(f"{BASE_URL}/api/analytics/insights/", headers=headers)
        print(f"Analytics Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Recommendations: {len(data.get('recommendations', []))}")
            print(f"Cost Savings: ${data.get('cost_savings', 0)}")
        return response.status_code == 200
    except Exception as e:
        print(f"Error testing analytics: {e}")
        return False

def main():
    """Run all tests"""
    print("Testing ZCHPC API Endpoints")
    print("=" * 40)
    
    # Test service types (no auth required)
    print("\n1. Testing Service Types...")
    test_service_types()
    
    # Test login
    print("\n2. Testing Login...")
    access_token = test_login()
    
    if access_token:
        # Test dashboard
        print("\n3. Testing Dashboard...")
        test_dashboard(access_token)
        
        # Test analytics
        print("\n4. Testing Analytics...")
        test_analytics(access_token)
    
    print("\n" + "=" * 40)
    print("API Testing Complete!")

if __name__ == '__main__':
    main()
