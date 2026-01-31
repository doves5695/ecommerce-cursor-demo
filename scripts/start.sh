#!/bin/bash
# 一键启动前后端（开发模式）

set -e
cd "$(dirname "$0")/.."

echo "=== 启动后端 ==="
cd backend
python -m venv venv 2>/dev/null || true
source venv/bin/activate 2>/dev/null || true
pip install -q -r requirements.txt
python seed.py
python app.py &
BACKEND_PID=$!
cd ..

echo "=== 启动前端 ==="
cd frontend
npm install
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✓ 后端: http://localhost:5000"
echo "✓ 前端: http://localhost:5173"
echo ""
echo "按 Ctrl+C 停止服务"
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
