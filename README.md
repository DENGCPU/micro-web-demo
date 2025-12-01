# qiankun 微前端 React Demo

基于 [qiankun](https://qiankun.umijs.org/) 微前端框架构建的 React 演示项目。

## 项目结构

```
微前端demo/
├── main-app/           # 主应用（基座）- 端口 3000
├── sub-app-home/       # 子应用 - 首页 - 端口 3001
├── sub-app-user/       # 子应用 - 用户管理 - 端口 3002
├── sub-app-product/    # 子应用 - 产品管理 - 端口 3003
├── sub-app-settings/   # 子应用 - 系统设置 - 端口 3004
├── package.json        # 根目录 package.json（包含启动脚本）
├── start.sh           # 一键启动脚本
└── README.md          # 说明文档
```

## 技术栈

- **微前端框架**: qiankun 2.x
- **前端框架**: React 18
- **构建工具**: Create React App + CRACO
- **样式方案**: 纯 CSS

## 快速开始

### 方式一：使用启动脚本（推荐）

```bash
# 1. 添加执行权限
chmod +x start.sh

# 2. 运行启动脚本（会自动安装依赖并启动所有应用）
./start.sh
```

### 方式二：使用 npm 命令

```bash
# 1. 安装根目录依赖
npm install

# 2. 安装所有应用的依赖
npm run install:all

# 3. 启动所有应用
npm start
```

### 方式三：手动启动

分别在 5 个终端中执行：

```bash
# 终端 1 - 主应用
cd main-app && npm install && npm start

# 终端 2 - 首页子应用
cd sub-app-home && npm install && npm start

# 终端 3 - 用户子应用
cd sub-app-user && npm install && npm start

# 终端 4 - 产品子应用
cd sub-app-product && npm install && npm start

# 终端 5 - 设置子应用
cd sub-app-settings && npm install && npm start
```

## 访问地址

启动成功后，访问 **http://localhost:3000** 即可看到完整的微前端应用。

| 应用 | 端口 | 地址 |
|------|------|------|
| 主应用 | 3000 | http://localhost:3000 |
| 首页子应用 | 3001 | http://localhost:3001 |
| 用户子应用 | 3002 | http://localhost:3002 |
| 产品子应用 | 3003 | http://localhost:3003 |
| 设置子应用 | 3004 | http://localhost:3004 |

## 主要功能

### 主应用 (main-app)
- 左侧菜单栏导航
- 子应用容器管理
- qiankun 微前端注册和启动

### 首页子应用 (sub-app-home)
- 数据概览卡片
- 系统状态展示

### 用户子应用 (sub-app-user)
- 用户列表展示
- 搜索功能
- 用户状态标签

### 产品子应用 (sub-app-product)
- 产品卡片展示
- 网格/列表视图切换
- 产品分类和价格展示

### 设置子应用 (sub-app-settings)
- 开关设置项
- 下拉选择项
- 系统信息展示

## qiankun 配置说明

### 主应用注册子应用

```javascript
import { registerMicroApps, start } from 'qiankun';

registerMicroApps([
  {
    name: 'sub-app-home',
    entry: '//localhost:3001',
    container: '#subapp-container',
    activeRule: '/home',
  },
  // ... 其他子应用
]);

start();
```

### 子应用生命周期导出

```javascript
export async function bootstrap() {
  console.log('bootstrap');
}

export async function mount(props) {
  render(props);
}

export async function unmount(props) {
  root.unmount();
}
```

### CRACO 配置（子应用）

```javascript
module.exports = {
  webpack: {
    configure: (config) => {
      config.output.library = 'sub-app-name-[name]';
      config.output.libraryTarget = 'umd';
      return config;
    },
  },
  devServer: {
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
};
```

## 常见问题

### 1. 子应用加载失败
- 确保所有子应用都已启动
- 检查端口是否被占用
- 确认 CORS 配置正确

### 2. 样式冲突
- qiankun 已启用 `experimentalStyleIsolation` 进行样式隔离
- 如仍有冲突，可使用 CSS Modules 或 CSS-in-JS 方案

### 3. 路由跳转问题
- 子应用内部路由需使用 `basename` 配置
- 跨应用跳转使用主应用的导航

## License

MIT

