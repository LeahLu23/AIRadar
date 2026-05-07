#!/usr/bin/env python
"""Test syntax of routes/api.py"""
import sys
sys.path.insert(0, 'd:\\桌面\\AIRadar\\backend')

try:
    print("Attempting to import routes.api...")
    from routes import api
    print("SUCCESS: routes.api imported successfully")
except SyntaxError as e:
    print(f"SYNTAX ERROR: {e}")
    import traceback
    traceback.print_exc()
except ImportError as e:
    print(f"IMPORT ERROR: {e}")
    import traceback
    traceback.print_exc()
except Exception as e:
    print(f"OTHER ERROR: {e}")
    import traceback
    traceback.print_exc()
