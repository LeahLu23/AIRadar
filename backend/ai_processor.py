import os
import requests
import traceback
from database import db, Product

class AIProcessor:
    """DeepSeek AI 内容处理类"""

    def __init__(self):
        self.api_key = os.getenv('DEEPSEEK_API_KEY')
        self.endpoint = "https://api.deepseek.com/v1/chat/completions"
        self.model = "deepseek-chat"

    def _extract_response_text(self, response):
        if not response:
            return ''
        if isinstance(response, dict):
            if 'choices' in response and len(response['choices']) > 0:
                choice = response['choices'][0]
                if isinstance(choice, dict) and 'message' in choice:
                    return choice['message'].get('content', '').strip()
        return str(response)

    def _call_deepseek(self, prompt, max_tokens=250):
        if not self.api_key:
            raise ValueError('DEEPSEEK_API_KEY not configured')

        headers = {
            'Authorization': f'Bearer {self.api_key}',
            'Content-Type': 'application/json'
        }
        payload = {
            'model': self.model,
            'messages': [
                {'role': 'user', 'content': prompt}
            ],
            'max_tokens': max_tokens
        }

        try:
            resp = requests.post(self.endpoint, headers=headers, json=payload, timeout=30)
            resp.raise_for_status()
            data = resp.json()
            return self._extract_response_text(data)
        except Exception as e:
            print('--- DeepSeek API 调用错误 ---')
            print(f'URL: {self.endpoint}')
            print(f'Request headers: {headers}')
            print(f'Request payload: {payload}')
            if hasattr(e, 'response') and e.response is not None:
                print(f'Response status: {e.response.status_code}')
                print(f'Response body: {e.response.text}')
            print(f'Exception: {e}')
            print(traceback.format_exc())
            return 'AI 调用失败，请稍后重试。'

    def summarize_content(self, title, description):
        """使用 DeepSeek 生成内容摘要"""
        prompt = f"""
        请为以下 AI 产品生成一个简洁的摘要（50-100字）：

        标题：{title}
        描述：{description}

        摘要应该包括：
        - 产品的主要功能
        - 目标用户
        - 创新点
        """

        return self._call_deepseek(prompt, max_tokens=200)

    def generate_tags(self, title, description):
        """生成产品标签"""
        prompt = f"""
        请为以下 AI 产品生成 3-5 个相关标签，用逗号分隔：

        标题：{title}
        描述：{description}

        标签应该简洁、有代表性。
        """

        return self._call_deepseek(prompt, max_tokens=100) or 'AI,技术'

    def ask_product_question(self, name, description, question):
        """调用 DeepSeek 回答产品相关问题"""
        prompt = f"""
        以下是 AI 产品的详细信息：

        产品名称：{name}
        产品描述：{description}

        请针对这个产品回答用户的问题：{question}

        如果问题涉及竞品、定位、应用场景、技术特点或市场趋势，请给出清晰、简明的回答。
        """
        return self._call_deepseek(prompt, max_tokens=300)

    def generate_daily_summary(self, products):
        """生成今日简报"""
        if not products:
            return '今日暂无新的 AI 产品动态。'

        product_text = '\n'.join([
            f"{idx + 1}. {product.name}：{product.summary or product.description or '暂无简介'}"
            for idx, product in enumerate(products[:10])
        ])

        prompt = f"""
        请根据以下 AI 产品动态生成一段今日 AI 产品动态摘要，不超过 120 字：

        {product_text}

        摘要应体现今日 AI 产品的热点、技术亮点、潜在应用场景和行业趋势。
        """

        return self._call_deepseek(prompt, max_tokens=220)

    def compare_products(self, product_a, product_b):
        """生成两个产品的对比分析"""
        prompt = f"""
        以下是两个 AI 产品的信息，请写一段对比分析报告，重点包含：定位差异、核心功能对比、适用场景、各自优劣势。

        产品 A：
        名称：{product_a.name}
        分类：{product_a.category}
        热度：{product_a.heat_score}
        标签：{product_a.tags}
        描述：{product_a.description or '暂无描述'}
        摘要：{product_a.summary or '暂无摘要'}

        产品 B：
        名称：{product_b.name}
        分类：{product_b.category}
        热度：{product_b.heat_score}
        标签：{product_b.tags}
        描述：{product_b.description or '暂无描述'}
        摘要：{product_b.summary or '暂无摘要'}

        请用清晰的段落格式输出，避免列表。"""

        try:
            return self._call_deepseek(prompt, max_tokens=320)
        except Exception as e:
            print(f"[WARNING] AI comparison failed: {e}")
            # 返回默认对比分析
            return f"""基于两个产品的基本信息进行对比分析：

{product_a.name}（{product_a.category}）和{product_b.name}（{product_b.category}）都是优秀的AI产品。

{product_a.name}的主要特点包括：{product_a.description[:100] if product_a.description else '暂无详细描述'}。其热度评分达到{product_a.heat_score}分。

{product_b.name}的主要特点包括：{product_b.description[:100] if product_b.description else '暂无详细描述'}。其热度评分达到{product_b.heat_score}分。

两个产品在各自领域都有独特的优势，建议根据具体使用场景选择最适合的产品。"""

    def generate_trend_insight(self, products):
        """生成产品趋势洞察"""
        if not products:
            return '当前暂无 AI 产品数据，无法生成趋势洞察。'

        category_counts = '\n'.join([
            f"{product.category}：热度 {product.heat_score}，标签 {product.tags or '无'}，简介 {product.summary or product.description or '暂无简介'}"
            for product in products[:15]
        ])

        prompt = f"""
        请根据以下 AI 产品数据生成一段不超过 200 字的趋势洞察，分析当前 AI 产品格局、热门方向和未来机会：

        {category_counts}

        输出应体现行业变化、产品差异、用户场景和发展趋势。"""

        return self._call_deepseek(prompt, max_tokens=220)

    def calculate_heat_score(self, title, description):
        """计算热度分数（基于内容分析）"""
        heat_keywords = ['热门', '突破', '创新', '融资', '发布']
        score = 0
        content = (title + description).lower()
        for keyword in heat_keywords:
            if keyword in content:
                score += 1
        return min(score, 10)

    def process_product(self, product):
        """处理单个产品"""
        if not product.summary:
            product.summary = self.summarize_content(product.name, product.description or "")

        if not product.tags:
            product.tags = self.generate_tags(product.name, product.description or "")

        if product.heat_score == 0:
            product.heat_score = self.calculate_heat_score(product.name, product.description or "")

        db.session.commit()

    def process_all_products(self):
        """处理所有未处理的 products"""
        products = Product.query.filter(
            (Product.summary == None) | (Product.tags == None) | (Product.heat_score == 0)
        ).all()

        for product in products:
            self.process_product(product)

        print(f"Processed {len(products)} products")