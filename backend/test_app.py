#!/usr/bin/env python3
from app import app
import traceback

try:
    print("Starting Flask app...")
    app.run(debug=True, port=5001, use_reloader=False)
except Exception as e:
    print('Error:', e)
    traceback.print_exc()