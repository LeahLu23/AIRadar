#!/usr/bin/env python
"""Test script for /api/insights endpoint"""
import sys
import requests
import json
import time

output = []

try:
    output.append("Testing /api/insights endpoint...")
    response = requests.get('http://localhost:5000/api/insights', timeout=10)
    output.append(f"Status Code: {response.status_code}")
    output.append(f"Response Headers: {dict(response.headers)}")
    output.append(f"Response Body:\n{response.text[:1000]}")
    
    if response.status_code == 200:
        data = response.json()
        output.append("\n--- Parsed JSON ---")
        output.append(f"Insight: {data.get('insight', 'N/A')[:200]}...")
        output.append(f"Category Counts: {data.get('category_counts', [])[:3]}")
        output.append(f"Heat Distribution: {data.get('heat_distribution', [])}")
except Exception as e:
    output.append(f"Error: {e}")
    import traceback
    output.append(traceback.format_exc())

# Write to file
with open('d:\\桌面\\AIRadar\\test_output.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(output))

# Also print
for line in output:
    print(line)
