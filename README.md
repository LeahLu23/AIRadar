# AIRadar - AI 产品动态追踪平台

AIRadar 是一个用于追踪 AI 产品动态的平台，通过爬虫和 RSS 抓取最新信息，使用 Claude AI 进行内容处理和摘要。

## 技术栈

- 前端：React + Tailwind CSS
- 后端：Python Flask
- 数据库：SQLite
- AI 处理：Claude API (claude-sonnet-4-20250514)

## 项目结构

- `/frontend` - React 前端项目
- `/backend` - Flask 后端项目
  - `app.py` - 主入口文件
  - `database.py` - 数据库初始化和模型
  - `crawler.py` - 爬虫和 RSS 抓取模块
  - `ai_processor.py` - Claude AI 内容处理模块
  - `scheduler.py` - 定时任务调度
  - `/routes` - API 路由文件
- `/scripts` - 工具脚本
- `README.md` - 项目说明

## 数据库表结构

1. `products` 表：id, name, description, category, source_url, summary, tags, heat_score, created_at, updated_at
2. `users` 表：id, email, password_hash, created_at
3. `favorites` 表：id, user_id, product_id, created_at
4. `daily_reports` 表：id, date, content, created_at

## 如何启动项目

### 后端启动

1. 进入 backend 目录：
   ```
   cd backend
   ```

2. 安装依赖：
   ```
   pip install -r requirements.txt
   ```

3. 运行 Flask 应用：
   ```
   python app.py
   ```

### 前端启动

1. 进入 frontend 目录：
   ```
   cd frontend
   ```

2. 安装依赖：
   ```
   npm install
   ```

3. 启动开发服务器：
   ```
   npm start
   ```

## 注意事项

- 确保已配置 Claude API 密钥
- 数据库文件会在首次运行时自动创建
- 前端默认运行在 http://localhost:3000，后端在 http://localhost:5000