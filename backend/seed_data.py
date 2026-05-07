#!/usr/bin/env python3
"""
AIRadar 示例数据插入脚本
插入 20 条真实的 AI 产品数据到数据库
"""

from database import db, Product
from flask import Flask

def seed_sample_data():
    """插入示例数据"""
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///airadar.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)

    with app.app_context():
        # 检查是否已有数据
        if Product.query.count() > 0:
            print("数据库已有数据，跳过插入示例数据")
            return

        # 示例数据
        sample_products = [
            {
                'name': 'ChatGPT',
                'description': 'OpenAI 开发的对话式 AI 助手，能够进行自然语言对话、回答问题、生成文本等',
                'category': '自然语言处理',
                'source_url': 'https://chat.openai.com/',
                'summary': 'ChatGPT 是基于 GPT 模型的聊天机器人，能够进行多轮对话，提供智能问答服务。',
                'tags': '对话AI,OpenAI,GPT,聊天机器人',
                'heat_score': 10
            },
            {
                'name': 'Midjourney',
                'description': '基于 AI 的图像生成工具，能够根据文本描述生成高质量艺术图像',
                'category': '计算机视觉',
                'source_url': 'https://www.midjourney.com/',
                'summary': 'Midjourney 使用 AI 技术将文本转换为精美的艺术图像，支持 Discord 集成。',
                'tags': '图像生成,艺术AI,Discord',
                'heat_score': 9
            },
            {
                'name': 'Cursor',
                'description': 'AI 驱动的代码编辑器，基于 VS Code，提供智能代码补全和编程辅助',
                'category': '人工智能',
                'source_url': 'https://cursor.sh/',
                'summary': 'Cursor 是一款专为 AI 编程设计的编辑器，提供上下文感知的代码建议。',
                'tags': '代码编辑器,AI编程,VS Code',
                'heat_score': 8
            },
            {
                'name': 'Perplexity',
                'description': 'AI 驱动的搜索引擎，提供实时、准确的搜索结果和答案',
                'category': '人工智能',
                'source_url': 'https://www.perplexity.ai/',
                'summary': 'Perplexity 使用 AI 技术提供更智能的搜索体验，引用来源并解释答案。',
                'tags': 'AI搜索,智能搜索,问答',
                'heat_score': 8
            },
            {
                'name': 'GitHub Copilot',
                'description': 'GitHub 和 OpenAI 合作的 AI 编程助手，提供代码自动补全',
                'category': '人工智能',
                'source_url': 'https://github.com/features/copilot',
                'summary': 'GitHub Copilot 使用 AI 分析代码上下文，提供智能代码建议。',
                'tags': '代码补全,编程助手,GitHub',
                'heat_score': 9
            },
            {
                'name': 'DALL-E',
                'description': 'OpenAI 的图像生成 AI，能够根据文本描述创建各种风格的图像',
                'category': '计算机视觉',
                'source_url': 'https://openai.com/dall-e-2/',
                'summary': 'DALL-E 可以将自然语言描述转换为图像，支持多种艺术风格。',
                'tags': '图像生成,OpenAI,艺术',
                'heat_score': 9
            },
            {
                'name': 'Stable Diffusion',
                'description': '开源的图像生成模型，支持本地部署和各种图像编辑任务',
                'category': '计算机视觉',
                'source_url': 'https://stability.ai/',
                'summary': 'Stable Diffusion 是一个强大的开源图像生成工具，支持多种应用场景。',
                'tags': '开源AI,图像生成,本地部署',
                'heat_score': 8
            },
            {
                'name': 'Claude',
                'description': 'Anthropic 开发的 AI 助手，注重安全和可靠性',
                'category': '自然语言处理',
                'source_url': 'https://www.anthropic.com/',
                'summary': 'Claude 是 Anthropic 的 AI 模型，提供安全、可靠的对话和文本生成服务。',
                'tags': 'AI助手,Anthropic,安全AI',
                'heat_score': 8
            },
            {
                'name': 'Gemini',
                'description': 'Google 的多模态 AI 模型，支持文本、图像等多种输入',
                'category': '人工智能',
                'source_url': 'https://gemini.google.com/',
                'summary': 'Gemini 是 Google 的下一代 AI 模型，支持多模态理解和生成。',
                'tags': '多模态AI,Google,Gemini',
                'heat_score': 9
            },
            {
                'name': 'Jasper',
                'description': 'AI 写作助手，帮助用户生成营销文案、博客文章等',
                'category': '自然语言处理',
                'source_url': 'https://www.jasper.ai/',
                'summary': 'Jasper 使用 AI 技术帮助用户快速生成高质量的营销和创意内容。',
                'tags': 'AI写作,营销文案,内容生成',
                'heat_score': 7
            },
            {
                'name': 'Runway ML',
                'description': 'AI 驱动的创意工具，支持视频编辑、图像生成等',
                'category': '计算机视觉',
                'source_url': 'https://runwayml.com/',
                'summary': 'Runway ML 提供 AI 增强的创意工具，用于视频和图像创作。',
                'tags': '视频编辑,创意工具,AI创作',
                'heat_score': 8
            },
            {
                'name': 'Synthesia',
                'description': 'AI 视频生成平台，能够创建逼真的人工智能主持人视频',
                'category': '计算机视觉',
                'source_url': 'https://www.synthesia.io/',
                'summary': 'Synthesia 使用 AI 生成专业视频内容，无需真人拍摄。',
                'tags': '视频生成,AI主持人,虚拟视频',
                'heat_score': 7
            },
            {
                'name': 'ElevenLabs',
                'description': 'AI 语音合成工具，支持多种语言和声音克隆',
                'category': '自然语言处理',
                'source_url': 'https://elevenlabs.io/',
                'summary': 'ElevenLabs 提供高质量的 AI 语音合成，支持声音克隆和多语言。',
                'tags': '语音合成,声音克隆,AI语音',
                'heat_score': 8
            },
            {
                'name': 'Replit',
                'description': 'AI 增强的在线编程环境，提供代码生成和调试辅助',
                'category': '人工智能',
                'source_url': 'https://replit.com/',
                'summary': 'Replit 是一个 AI 驱动的编程平台，支持协作和快速原型开发。',
                'tags': '在线编程,AI编程,协作开发',
                'heat_score': 7
            },
            {
                'name': 'Tabnine',
                'description': 'AI 代码补全工具，支持多种编程语言',
                'category': '人工智能',
                'source_url': 'https://www.tabnine.com/',
                'summary': 'Tabnine 使用机器学习提供智能代码补全，提高开发效率。',
                'tags': '代码补全,机器学习,编程工具',
                'heat_score': 7
            },
            {
                'name': 'Hugging Face',
                'description': 'AI 模型和数据集的开源平台，提供预训练模型',
                'category': '机器学习',
                'source_url': 'https://huggingface.co/',
                'summary': 'Hugging Face 是 AI 社区的中心，提供丰富的预训练模型和工具。',
                'tags': '开源AI,预训练模型,AI社区',
                'heat_score': 9
            },
            {
                'name': 'OpenAI API',
                'description': 'OpenAI 提供的 API 服务，支持 GPT 模型的集成',
                'category': '人工智能',
                'source_url': 'https://platform.openai.com/',
                'summary': 'OpenAI API 允许开发者集成强大的 AI 模型到自己的应用中。',
                'tags': 'API服务,OpenAI,GPT',
                'heat_score': 10
            },
            {
                'name': 'Anthropic Claude API',
                'description': 'Anthropic 的 Claude 模型 API 服务',
                'category': '自然语言处理',
                'source_url': 'https://www.anthropic.com/api',
                'summary': 'Anthropic 提供 Claude 模型的 API，支持安全可靠的 AI 集成。',
                'tags': 'API,Claude,安全AI',
                'heat_score': 8
            },
            {
                'name': 'Midjourney V5',
                'description': 'Midjourney 的最新版本，提供更高质量的图像生成',
                'category': '计算机视觉',
                'source_url': 'https://www.midjourney.com/',
                'summary': 'Midjourney V5 显著提升了图像生成质量和细节表现。',
                'tags': '图像生成,高质量AI,Midjourney',
                'heat_score': 9
            },
            {
                'name': 'Sora',
                'description': 'OpenAI 的视频生成 AI，能够根据文本创建视频内容',
                'category': '计算机视觉',
                'source_url': 'https://openai.com/sora/',
                'summary': 'Sora 是 OpenAI 的视频生成模型，能够创建高质量的视频内容。',
                'tags': '视频生成,OpenAI,Sora',
                'heat_score': 9
            }
        ]

        # 插入数据
        for product_data in sample_products:
            product = Product(**product_data)
            db.session.add(product)

        db.session.commit()
        print(f"成功插入 {len(sample_products)} 条示例数据")

if __name__ == '__main__':
    seed_sample_data()