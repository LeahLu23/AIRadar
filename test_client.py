#!/usr/bin/env python
"""Test /api/insights endpoint with detailed debugging"""
import sys
import os
import time

# Add backend path
sys.path.insert(0, 'd:\\桌面\\AIRadar\\backend')
os.environ['DEEPSEEK_API_KEY'] = 'sk-test'  # Dummy key for testing

try:
    print("Step 1: Importing app...")
    from app import app
    print("SUCCESS: App imported")
    
    print("\nStep 2: Creating test client...")
    client = app.test_client()
    print("SUCCESS: Test client created")
    
    print("\nStep 3: Making request to /api/insights...")
    response = client.get('/api/insights')
    print(f"Response Status: {response.status_code}")
    print(f"Response Data: {response.data[:500]}")
    
    if response.status_code == 200:
        import json
        data = response.get_json()
        print(f"JSON parsed successfully")
        print(f"Keys: {list(data.keys())}")
    else:
        print(f"Error response: {response.data.decode()[:1000]}")
        
except Exception as e:
    print(f"ERROR: {e}")
    import traceback
    traceback.print_exc()
