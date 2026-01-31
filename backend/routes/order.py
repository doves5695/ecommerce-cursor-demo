"""订单路由"""
from flask import Blueprint, request
from models import db
from models.order import Order, OrderItem

order_bp = Blueprint("order", __name__)


@order_bp.route("/orders", methods=["POST"])
def create_order():
    """创建订单 - 接收购物车数据"""
    data = request.get_json()
    if not data:
        return {"error": "请求体不能为空"}, 400

    items = data.get("items", [])
    total_price = data.get("total_price")

    if not items or total_price is None:
        return {"error": "缺少商品或总价"}, 400

    order = Order(total_price=float(total_price))
    db.session.add(order)
    db.session.flush()

    for item in items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=item.get("product_id"),
            product_name=item.get("product_name", ""),
            price=float(item.get("price", 0)),
            quantity=int(item.get("quantity", 1)),
        )
        db.session.add(order_item)

    db.session.commit()
    return {"id": order.id, "message": "订单创建成功"}
