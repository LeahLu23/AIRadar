import requests
import xml.etree.ElementTree as ET
from datetime import datetime
from database import db, Product

class ProductCrawler:
    """AI 产品爬虫类"""

    def __init__(self):
        self.sources = [
            'https://techcrunch.com/tag/artificial-intelligence/feed/',
            'https://venturebeat.com/ai/feed/',
            # 添加更多 RSS 源
        ]

    def fetch_rss_feed(self, url):
        """从 RSS 源获取数据"""
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            root = ET.fromstring(response.content)

            entries = []
            for item in root.findall('.//item'):
                entry = {
                    'title': item.find('title').text if item.find('title') is not None else 'Unknown',
                    'summary': item.find('description').text if item.find('description') is not None else '',
                    'link': item.find('link').text if item.find('link') is not None else '',
                }
                entries.append(entry)
            return entries
        except Exception as e:
            print(f"Error fetching RSS from {url}: {e}")
            return []

    def parse_product_info(self, entry):
        """解析 RSS 条目为产品信息"""
        return {
            'name': entry.get('title', 'Unknown'),
            'description': entry.get('summary', ''),
            'source_url': entry.get('link', ''),
            'category': 'AI',  # 默认分类
        }

    def save_product(self, product_data):
        """保存产品到数据库"""
        # 检查是否已存在
        existing = Product.query.filter_by(source_url=product_data['source_url']).first()
        if existing:
            return existing

        product = Product(**product_data)
        db.session.add(product)
        db.session.commit()
        return product

    def crawl_all_sources(self):
        """爬取所有 RSS 源"""
        for url in self.sources:
            entries = self.fetch_rss_feed(url)
            for entry in entries:
                product_data = self.parse_product_info(entry)
                self.save_product(product_data)

def run_crawler():
    """运行爬虫任务"""
    crawler = ProductCrawler()
    crawler.crawl_all_sources()
    print("Crawler completed")