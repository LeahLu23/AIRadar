from .api import api_bp

def register_routes(app):
    """注册所有路由"""
    app.register_blueprint(api_bp, url_prefix='/api')