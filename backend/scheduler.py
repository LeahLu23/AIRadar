from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger
from crawler import run_crawler
from ai_processor import AIProcessor
from database import db, DailyReport
from datetime import datetime, date

def init_scheduler(app):
    """初始化定时任务调度器"""
    scheduler = BackgroundScheduler()

    # 每天早上8点运行爬虫
    scheduler.add_job(
        func=lambda: run_daily_crawler(app),
        trigger=CronTrigger(hour=8, minute=0),
        id='daily_crawler',
        name='Daily Product Crawler'
    )

    # 每天早上9点处理 AI 内容
    scheduler.add_job(
        func=lambda: run_daily_ai_processing(app),
        trigger=CronTrigger(hour=9, minute=0),
        id='daily_ai_processing',
        name='Daily AI Content Processing'
    )

    # 每天晚上10点生成日报
    scheduler.add_job(
        func=lambda: generate_daily_report(app),
        trigger=CronTrigger(hour=22, minute=0),
        id='daily_report',
        name='Daily Report Generation'
    )

    scheduler.start()

def run_daily_crawler(app):
    """运行每日爬虫任务"""
    with app.app_context():
        print("Starting daily crawler...")
        run_crawler()
        print("Daily crawler completed")

def run_daily_ai_processing(app):
    """运行每日 AI 处理任务"""
    with app.app_context():
        print("Starting daily AI processing...")
        processor = AIProcessor()
        processor.process_all_products()
        print("Daily AI processing completed")

def generate_daily_report(app):
    """生成每日报告"""
    with app.app_context():
        today = date.today()

        # 获取今天的热门产品
        from database import Product
        hot_products = Product.query.filter(
            Product.created_at >= datetime.combine(today, datetime.min.time())
        ).order_by(Product.heat_score.desc()).limit(10).all()

        # 生成报告内容
        report_content = f"# {today} AI 产品日报\n\n"
        report_content += f"今日共发现 {len(hot_products)} 个热门 AI 产品：\n\n"

        for i, product in enumerate(hot_products, 1):
            report_content += f"{i}. **{product.name}**\n"
            report_content += f"   - 分类：{product.category}\n"
            report_content += f"   - 热度：{product.heat_score}\n"
            report_content += f"   - 摘要：{product.summary[:100]}...\n\n"

        # 保存到数据库
        report = DailyReport(date=today, content=report_content)
        db.session.add(report)
        db.session.commit()

        print(f"Daily report generated for {today}")