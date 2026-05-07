#!/usr/bin/env python3
"""
AIRadar 数据库初始化脚本
用于创建 SQLite 数据库和初始化表结构
"""

import os
from database import init_db
from flask import Flask

def main():
    """初始化数据库"""
    app = Flask(__name__)

    # 配置数据库
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///airadar.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # 初始化数据库（创建表）
    init_db(app)

    print("数据库初始化完成！")
    print("创建的表：products, users, favorites, daily_reports, feedback")

if __name__ == '__main__':
    main()