#!/bin/bash

# qiankun 微前端 Demo 启动脚本

echo "🚀 启动 qiankun 微前端 Demo..."
echo ""

# 检查是否安装了依赖
check_deps() {
    if [ ! -d "$1/node_modules" ]; then
        echo "📦 正在安装 $1 的依赖..."
        cd "$1" && npm install
        cd ..
    fi
}

# 检查所有应用的依赖
check_deps "main-app"
check_deps "sub-app-home"
check_deps "sub-app-user"
check_deps "sub-app-product"
check_deps "sub-app-settings"

echo ""
echo "✅ 依赖检查完成，开始启动所有应用..."
echo ""
echo "📍 主应用:     http://localhost:3000"
echo "📍 首页子应用:  http://localhost:3001"
echo "📍 用户子应用:  http://localhost:3002"
echo "📍 产品子应用:  http://localhost:3003"
echo "📍 设置子应用:  http://localhost:3004"
echo ""

# 并行启动所有应用
npx concurrently \
    --names "MAIN,HOME,USER,PROD,SET" \
    --prefix-colors "bgBlue.bold,bgGreen.bold,bgYellow.bold,bgMagenta.bold,bgCyan.bold" \
    "cd main-app && npm start" \
    "cd sub-app-home && npm start" \
    "cd sub-app-user && npm start" \
    "cd sub-app-product && npm start" \
    "cd sub-app-settings && npm start"


