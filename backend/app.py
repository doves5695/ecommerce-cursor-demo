"""
Flask 应用入口
"""
import os

from flask import Flask, jsonify
from flask_cors import CORS
from werkzeug.exceptions import HTTPException

from config import Config
from models import db
from routes import register_routes


def register_error_handlers(app: Flask) -> None:
    """统一 JSON 错误格式"""

    @app.errorhandler(400)
    def bad_request(e):
        return jsonify(error=get_error_message(e, "请求参数错误")), 400

    @app.errorhandler(401)
    def unauthorized(e):
        return jsonify(error=get_error_message(e, "未授权")), 401

    @app.errorhandler(404)
    def not_found(e):
        return jsonify(error=get_error_message(e, "资源不存在")), 404

    @app.errorhandler(500)
    def server_error(e):
        return jsonify(error=get_error_message(e, "服务器内部错误")), 500

    @app.errorhandler(Exception)
    def handle_exception(e):
        if isinstance(e, HTTPException):
            return jsonify(error=get_error_message(e, str(e))), e.code
        return jsonify(error="服务器内部错误"), 500


def get_error_message(e, default: str) -> str:
    """从异常提取错误信息"""
    if hasattr(e, "description") and e.description:
        return e.description
    return str(e) if str(e) else default


def create_app(config_class=Config) -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_class)

    # 初始化扩展
    db.init_app(app)
    CORS(app, origins=["http://localhost:5173", "http://127.0.0.1:5173"])

    # 注册路由
    register_routes(app)

    # 统一错误处理
    register_error_handlers(app)

    # 创建数据库表
    with app.app_context():
        db.create_all()

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=True)
