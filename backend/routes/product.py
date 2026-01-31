"""商品路由"""
from flask import Blueprint
from models import db
from models.product import Product

product_bp = Blueprint("product", __name__)


@product_bp.route("/products", methods=["GET"])
def get_products():
    """获取商品列表"""
    products = Product.query.all()
    return {"products": [p.to_dict() for p in products]}
