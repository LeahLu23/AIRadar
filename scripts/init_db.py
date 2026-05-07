#!/usr/bin/env python3
"""
AIRadar 初始化脚本
用于初始化数据库和基础数据
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from backend.database import init_db
from flask import Flask

def init_database():
    """初始化数据库"""
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///airadar.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    init_db(app)
    print("数据库初始化完成")

def seed_sample_data():
    """插入示例数据"""
    from backend.database import db, Product
    from backend.ai_processor import AIProcessor

    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///airadar.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)

    with app.app_context():
        # 检查是否已有数据
        if Product.query.count() > 0:
            print("数据库已有数据，跳过示例数据插入")
            return

        # 插入示例产品
        sample_products = [
            {
                'name': 'ChatGPT',
                'description': 'OpenAI 开发的对话式 AI 助手',
                'category': 'NLP',
                'source_url': 'https://chat.openai.com/',
            },
            {
                'name': 'DALL-E',
                'description': 'OpenAI 的图像生成 AI',
                'category': 'CV',
                'source_url': 'https://openai.com/dall-e-2/',
            },
            {
                'name': 'GitHub Copilot',
                'description': 'GitHub 和 OpenAI 合作的代码生成工具',
                'category': 'AI',
                'source_url': 'https://github.com/features/copilot',
            }
        ]

        processor = AIProcessor()

        for product_data in sample_products:
            product = Product(**product_data)
            db.session.add(product)
            db.session.commit()

            # 处理 AI 内容
            processor.process_product(product)

        print("示例数据插入完成")

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'seed':
        seed_sample_data()
    else:
        init_database()