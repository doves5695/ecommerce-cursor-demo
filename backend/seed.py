"""初始化示例商品数据"""
import sys
from app import app
from models import db
from models.product import Product


def seed():
    with app.app_context():
        if Product.query.first():
            print("数据库已有数据，跳过 seed")
            return

        # 使用 picsum.photos 提供占位图，便于练习图片优化（懒加载、尺寸、压缩等）
        products = [
            Product(name="无线蓝牙耳机", price=299, stock=50, image_url="https://picsum.photos/id/1/400/400"),
            Product(name="机械键盘", price=449, stock=30, image_url="https://picsum.photos/id/2/400/400"),
            Product(name="便携充电宝 20000mAh", price=159, stock=80, image_url="https://picsum.photos/id/3/400/400"),
            Product(name="智能手表", price=899, stock=20, image_url="https://picsum.photos/id/4/400/400"),
            Product(name="USB-C 扩展坞", price=199, stock=45, image_url="https://picsum.photos/id/5/400/400"),
            Product(name="无线鼠标", price=89, stock=120, image_url="https://picsum.photos/id/6/400/400"),
            Product(name="显示器支架", price=199, stock=35, image_url="https://picsum.photos/id/7/400/400"),
            Product(name="笔记本散热支架", price=79, stock=60, image_url="https://picsum.photos/id/8/400/400"),
            Product(name="Type-C 数据线 1m", price=39, stock=200, image_url="https://picsum.photos/id/9/400/400"),
            Product(name="手机支架 桌面款", price=49, stock=90, image_url="https://picsum.photos/id/10/400/400"),
            Product(name="降噪耳机", price=599, stock=25, image_url="https://picsum.photos/id/11/400/400"),
            Product(name="运动手环", price=199, stock=55, image_url="https://picsum.photos/id/12/400/400"),
            Product(name="蓝牙音箱", price=259, stock=40, image_url="https://picsum.photos/id/13/400/400"),
            Product(name="移动硬盘 1TB", price=399, stock=30, image_url="https://picsum.photos/id/14/400/400"),
            Product(name="U盘 64GB", price=69, stock=100, image_url="https://picsum.photos/id/15/400/400"),
            Product(name="手机壳 硅胶", price=29, stock=150, image_url="https://picsum.photos/id/16/400/400"),
            Product(name="钢化膜 手机", price=19, stock=200, image_url="https://picsum.photos/id/17/400/400"),
            Product(name="桌面收纳盒", price=59, stock=70, image_url="https://picsum.photos/id/18/400/400"),
            Product(name="键盘清洁套装", price=39, stock=80, image_url="https://picsum.photos/id/19/400/400"),
            Product(name="HDMI 转接线", price=49, stock=95, image_url="https://picsum.photos/id/20/400/400"),
            Product(name="多口充电器 65W", price=129, stock=45, image_url="https://picsum.photos/id/21/400/400"),
            Product(name="静音机械键盘", price=529, stock=20, image_url="https://picsum.photos/id/22/400/400"),
            Product(name="人体工学鼠标垫", price=79, stock=65, image_url="https://picsum.photos/id/23/400/400"),
            Product(name="摄像头 1080P", price=189, stock=35, image_url="https://picsum.photos/id/24/400/400"),
            Product(name="麦克风 电容麦", price=299, stock=25, image_url="https://picsum.photos/id/25/400/400"),
        ]
        db.session.add_all(products)
        db.session.commit()
        print(f"已添加 {len(products)} 个示例商品")


if __name__ == "__main__":
    seed()
    sys.exit(0)
