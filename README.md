# 电商项目

前后端分离的电商 Demo：React 18 + Vite + Zustand + Flask。

## 技术栈

- **前端**: React 18, Vite, Zustand, TypeScript, Tailwind CSS, Axios, react-hot-toast
- **后端**: Python, Flask, Flask-SQLAlchemy, Flask-Cors

## 快速启动

### 方式一：脚本启动（推荐）

```bash
chmod +x scripts/start.sh
./scripts/start.sh
```

### 方式二：手动启动

**后端：**
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python seed.py   # 初始化示例商品
python app.py
```

**前端：**
```bash
cd frontend
npm install
npm run dev
```

### 方式三：Docker Compose

```bash
docker-compose up --build
```

## 访问

- 前端: http://localhost:5173
- 后端 API: http://localhost:5000

## 目录结构

```
├── backend/
│   ├── app.py          # Flask 入口
│   ├── config.py       # 配置
│   ├── models/         # 数据库模型
│   ├── routes/         # API 路由
│   └── seed.py         # 示例数据
├── frontend/
│   └── src/
│       ├── api/        # Axios 请求
│       ├── store/      # Zustand 状态
│       ├── components/
│       └── pages/
└── scripts/
    └── start.sh        # 一键启动
```

## API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/products | 商品列表 |
| POST | /api/orders | 创建订单（购物车） |
