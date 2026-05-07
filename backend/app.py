import os
import sys
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

# Add current directory to path
sys.path.insert(0, os.path.dirname(__file__))

from database import init_db
from routes import register_routes
from scheduler import init_scheduler

load_dotenv()

deepseek_key = os.getenv('DEEPSEEK_API_KEY') or ''
if deepseek_key:
    print(f'DeepSeek key loaded: {deepseek_key[:5]}****')
else:
    print('DeepSeek key not found in environment')

app = Flask(__name__)
CORS(app)

# 配置数据库
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///airadar.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# 初始化数据库
init_db(app)

# 注册路由
register_routes(app)

# 初始化定时任务
init_scheduler(app)

if __name__ == '__main__':
    # 生产环境：禁用调试和重加载
    app.run(debug=False, use_reloader=False, threaded=True, port=5002)