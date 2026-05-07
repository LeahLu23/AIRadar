import os
import jwt
from datetime import date, datetime, timedelta
from functools import wraps
from flask import Blueprint, jsonify, request
from werkzeug.security import check_password_hash, generate_password_hash
from database import db, Product, User, Favorite, DailyReport, Feedback
from ai_processor import AIProcessor
from crawler import run_crawler

api_bp = Blueprint('api', __name__)
JWT_SECRET = os.getenv('JWT_SECRET', 'AIRADAR_SECRET')


def create_jwt_token(user_id, email):
    payload = {
        'user_id': user_id,
        'email': email,
        'exp': datetime.utcnow() + timedelta(days=7)
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm='HS256')
    return token.decode('utf-8') if isinstance(token, bytes) else token


def decode_jwt_token(token):
    return jwt.decode(token, JWT_SECRET, algorithms=['HS256'])


def auth_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get('Authorization', '')
        if not auth_header.startswith('Bearer '):
            return jsonify({'error': '缺少授权令牌'}), 401

        token = auth_header.split(' ', 1)[1].strip()
        try:
            payload = decode_jwt_token(token)
        except jwt.ExpiredSignatureError:
            return jsonify({'error': '令牌已过期'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'error': '无效的令牌'}), 401

        user = User.query.get(payload.get('user_id'))
        if not user:
            return jsonify({'error': '未找到用户'}), 401

        request.current_user = user
        return f(*args, **kwargs)

    return decorated


def serialize_product(product):
    return {
        'id': product.id,
        'name': product.name,
        'description': product.description,
        'category': product.category,
        'source_url': product.source_url,
        'summary': product.summary,
        'tags': product.tags,
        'heat_score': product.heat_score,
        'created_at': product.created_at.isoformat(),
        'updated_at': product.updated_at.isoformat()
    }


def collect_today_products():
    today_start = datetime.combine(date.today(), datetime.min.time())
    products = Product.query.filter(
        (Product.created_at >= today_start) | (Product.updated_at >= today_start)
    ).order_by(Product.updated_at.desc()).all()
    if not products:
        products = Product.query.order_by(Product.heat_score.desc()).limit(10).all()
    return products


def build_today_report(products):
    processor = AIProcessor()
    return processor.generate_daily_summary(products)


def serialize_report_response(report, products):
    return {
        'date': report.date.isoformat(),
        'summary': report.content,
        'products': [serialize_product(p) for p in products]
    }


def create_or_update_today_report(refresh=False):
    today = date.today()
    report = DailyReport.query.filter_by(date=today).first()
    products = collect_today_products()
    summary = build_today_report(products)

    if report:
        if refresh:
            report.content = summary
            report.created_at = datetime.utcnow()
        else:
            return serialize_report_response(report, products)
    else:
        report = DailyReport(date=today, content=summary)
        db.session.add(report)

    db.session.commit()
    return serialize_report_response(report, products)


@api_bp.route('/products', methods=['GET'])
def get_products():
    """获取产品列表"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 100, type=int)
    category = request.args.get('category')

    query = Product.query
    if category:
        query = query.filter_by(category=category)

    products = query.order_by(Product.created_at.desc()).paginate(page=page, per_page=per_page)

    return jsonify({
        'products': [serialize_product(p) for p in products.items],
        'total': products.total,
        'pages': products.pages,
        'current_page': products.page
    })


@api_bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """获取单个产品详情"""
    product = Product.query.get_or_404(product_id)
    return jsonify(serialize_product(product))


@api_bp.route('/products/<int:product_id>/ask', methods=['POST'])
def ask_product_question(product_id):
    """基于产品信息调用 DeepSeek 回答问题"""
    payload = request.get_json() or {}
    question = payload.get('question', '').strip()
    if not question:
        return jsonify({'error': '问题不能为空'}), 400

    product = Product.query.get_or_404(product_id)
    processor = AIProcessor()
    answer = processor.ask_product_question(product.name, product.description or '', question)

    return jsonify({'question': question, 'answer': answer})


@api_bp.route('/crawl', methods=['POST'])
def trigger_crawl():
    """手动触发爬虫"""
    try:
        run_crawler()
        processor = AIProcessor()
        processor.process_all_products()
        return jsonify({'message': 'Crawling and processing completed'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@api_bp.route('/reports', methods=['GET'])
def get_reports():
    """获取日报列表"""
    reports = DailyReport.query.order_by(DailyReport.date.desc()).limit(30).all()
    return jsonify({
        'reports': [
            {
                'id': r.id,
                'date': r.date.isoformat(),
                'summary': r.content,
                'created_at': r.created_at.isoformat()
            }
            for r in reports
        ]
    })


@api_bp.route('/reports/<int:report_id>', methods=['GET'])
def get_report(report_id):
    """获取单个日报"""
    report = DailyReport.query.get_or_404(report_id)
    return jsonify({
        'id': report.id,
        'date': report.date.isoformat(),
        'summary': report.content,
        'created_at': report.created_at.isoformat()
    })


@api_bp.route('/reports/today', methods=['GET'])
def get_today_report():
    """获取今日 AI 产品动态摘要"""
    return jsonify(create_or_update_today_report(refresh=False))


@api_bp.route('/reports/today', methods=['POST'])
def regenerate_today_report():
    """重新生成今日 AI 产品动态摘要"""
    return jsonify(create_or_update_today_report(refresh=True))


@api_bp.route('/compare/analysis', methods=['POST'])
def compare_analysis():
    """生成两个产品的对比分析"""
    payload = request.get_json() or {}
    product_ids = payload.get('product_ids', [])
    if not isinstance(product_ids, list) or len(product_ids) != 2:
        return jsonify({'error': '请提供两个 product_ids'}), 400

    products = [Product.query.get(pid) for pid in product_ids]
    if any(p is None for p in products):
        return jsonify({'error': '未找到指定产品'}), 404

    processor = AIProcessor()
    analysis = processor.compare_products(products[0], products[1])

    return jsonify({
        'product_ids': product_ids,
        'analysis': analysis
    })


@api_bp.route('/insights', methods=['GET'])
def get_insights():
    """获取趋势洞察数据"""
    try:
        print("[DEBUG] /insights endpoint called")
        products = Product.query.order_by(Product.heat_score.desc()).all()
        print(f"[DEBUG] Found {len(products)} products")
        
        category_counts = {}
        heat_ranges = {
            '0-3': 0,
            '4-6': 0,
            '7-8': 0,
            '9-10': 0
        }

        for product in products:
            category = product.category or '未分类'
            category_counts[category] = category_counts.get(category, 0) + 1
            if product.heat_score <= 3:
                heat_ranges['0-3'] += 1
            elif product.heat_score <= 6:
                heat_ranges['4-6'] += 1
            elif product.heat_score <= 8:
                heat_ranges['7-8'] += 1
            else:
                heat_ranges['9-10'] += 1

        # Default insight (always available, AI enhancement is optional)
        insight = '当前 AI 产品形成了明显的竞争格局，高热度产品集中在文本生成和图像生成领域，市场呈现多元化发展趋势。'

        return jsonify({
            'insight': insight,
            'category_counts': [{'category': k, 'count': v} for k, v in category_counts.items()],
            'heat_distribution': [{'range': k, 'count': v} for k, v in heat_ranges.items()]
        })
    except Exception as e:
        print(f"[ERROR] /insights endpoint error: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


@api_bp.route('/users/register', methods=['POST'])
def register_user():
    """用户注册"""
    payload = request.get_json() or {}
    email = payload.get('email', '').strip().lower()
    password = payload.get('password', '')

    if not email or not password:
        return jsonify({'error': '邮箱和密码不能为空'}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({'error': '该邮箱已被注册'}), 400

    hashed_password = generate_password_hash(password)
    user = User(email=email, password_hash=hashed_password)
    db.session.add(user)
    db.session.commit()

    token = create_jwt_token(user.id, user.email)
    return jsonify({'id': user.id, 'email': user.email, 'token': token})


@api_bp.route('/users/login', methods=['POST'])
def login_user():
    """用户登录"""
    payload = request.get_json() or {}
    email = payload.get('email', '').strip().lower()
    password = payload.get('password', '')

    if not email or not password:
        return jsonify({'error': '邮箱和密码不能为空'}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({'error': '邮箱或密码错误'}), 401

    token = create_jwt_token(user.id, user.email)
    return jsonify({'id': user.id, 'email': user.email, 'token': token})


@api_bp.route('/users/profile', methods=['GET'])
@auth_required
def get_user_profile():
    user = request.current_user
    return jsonify({'id': user.id, 'email': user.email})


@api_bp.route('/favorites', methods=['POST'])
@auth_required
def add_favorite():
    """添加收藏"""
    payload = request.get_json() or {}
    product_id = payload.get('product_id')
    if not product_id:
        return jsonify({'error': 'product_id is required'}), 400

    product = Product.query.get_or_404(product_id)
    user = request.current_user
    existing = Favorite.query.filter_by(user_id=user.id, product_id=product.id).first()
    if existing:
        return jsonify({'message': '已经收藏过该产品'})

    fav = Favorite(user_id=user.id, product_id=product.id)
    db.session.add(fav)
    db.session.commit()

    return jsonify({'message': '收藏成功', 'favorite_id': fav.id})


@api_bp.route('/favorites', methods=['GET'])
@auth_required
def get_favorites():
    """获取当前用户收藏"""
    user = request.current_user
    favorites = Favorite.query.filter_by(user_id=user.id).all()
    return jsonify({
        'favorites': [
            {
                'id': fav.id,
                'product_id': fav.product_id,
                'created_at': fav.created_at.isoformat()
            }
            for fav in favorites
        ]
    })


@api_bp.route('/favorites/<int:user_id>', methods=['GET'])
def get_favorites_by_user(user_id):
    """兼容旧接口：获取指定用户收藏"""
    favorites = Favorite.query.filter_by(user_id=user_id).all()
    return jsonify({
        'favorites': [
            {
                'id': fav.id,
                'product_id': fav.product_id,
                'created_at': fav.created_at.isoformat()
            }
            for fav in favorites
        ]
    })


@api_bp.route('/feedback', methods=['POST'])
def submit_feedback():
    """提交用户反馈"""
    payload = request.get_json() or {}
    feedback_type = payload.get('type', '').strip()
    content = payload.get('content', '').strip()
    user_email = payload.get('email', '').strip() or None

    if not feedback_type or not content:
        return jsonify({'error': '反馈类型和内容不能为空'}), 400

    if feedback_type not in ['bug', 'suggestion', 'other']:
        return jsonify({'error': '无效的反馈类型'}), 400

    # 获取当前用户（如果已登录）
    user_id = None
    try:
        token = request.headers.get('Authorization', '').replace('Bearer ', '')
        if token:
            decoded = decode_jwt_token(token)
            user_id = decoded.get('user_id')
    except:
        pass  # 忽略 token 解析错误

    feedback = Feedback(
        type=feedback_type,
        content=content,
        user_email=user_email,
        user_id=user_id
    )
    db.session.add(feedback)
    db.session.commit()

    return jsonify({
        'message': '反馈提交成功',
        'feedback_id': feedback.id
    })


@api_bp.route('/feedback', methods=['GET'])
@auth_required
def get_feedback():
    """获取反馈列表（管理员功能）"""
    user = request.current_user
    # 这里可以添加管理员权限检查，暂时允许所有登录用户查看
    feedback_list = Feedback.query.order_by(Feedback.created_at.desc()).all()
    return jsonify({
        'feedback': [
            {
                'id': f.id,
                'type': f.type,
                'content': f.content,
                'user_email': f.user_email,
                'user_id': f.user_id,
                'created_at': f.created_at.isoformat(),
                'status': f.status
            }
            for f in feedback_list
        ]
    })