"""路由模块"""
from routes.product import product_bp
from routes.order import order_bp


def register_routes(app):
    app.register_blueprint(product_bp, url_prefix="/api")
    app.register_blueprint(order_bp, url_prefix="/api")
