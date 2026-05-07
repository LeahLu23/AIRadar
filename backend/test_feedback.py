#!/usr/bin/env python3
import sys
import traceback
sys.path.insert(0, '.')

try:
    print("Importing app...")
    from app import app
    print("App imported successfully")
    
    print("Creating test client...")
    with app.test_client() as client:
        print("Testing feedback API using test client...")
        response = client.post('/api/feedback', json={
            'type': 'suggestion',
            'content': 'Test feedback'
        })
        print(f"Status: {response.status_code}")
        print(f"Response: {response.get_json()}")
except Exception as e:
    print(f"Error: {e}")
    traceback.print_exc()
