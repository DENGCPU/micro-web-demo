# EHR 工作台微前端整合技术方案

## 一、项目概述

### 1.1 目标

将 5 个独立的历史 React 项目整合到统一的 **EHR 工作台** 中，实现：
- 统一的用户入口和导航
- 独立的子应用开发和部署
- 良好的用户体验和性能
- 平滑的迁移过程

### 1.2 技术选型

| 模块 | 技术方案 | 说明 |
|------|---------|------|
| 微前端框架 | qiankun 2.x | 阿里开源，成熟稳定，社区活跃 |
| 主应用框架 | React 18 | 与子应用技术栈统一 |
| 路由方案 | react-router-dom v6 | 主应用路由管理 |
| 状态共享 | qiankun actions / props | 跨应用通信 |
| 构建工具 | 原有构建工具 + 改造 | 最小化改动 |

---

## 二、架构设计

### 2.1 整体架构图

```
┌─────────────────────────────────────────────────────────────────┐
│                        EHR 工作台（主应用）                        │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                     统一 Header                          │   │
│  │  Logo  |  导航菜单  |  消息通知  |  用户中心  |  退出登录   │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌─────────────┬────────────────────────────────────────────┐   │
│  │             │                                            │   │
│  │   侧边栏     │          子应用渲染容器                     │   │
│  │   菜单导航   │         #subapp-viewport                  │   │
│  │             │                                            │   │
│  │  - 子应用1   │    ┌────────────────────────────────┐     │   │
│  │  - 子应用2   │    │                                │     │   │
│  │  - 子应用3   │    │     当前激活的子应用内容         │     │   │
│  │  - 子应用4   │    │                                │     │   │
│  │  - 子应用5   │    │                                │     │   │
│  │             │    └────────────────────────────────┘     │   │
│  └─────────────┴────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 目录结构规划

```
EHR-workspace/
├── ehr-main/                    # 主应用（基座）
│   ├── src/
│   │   ├── components/          # 公共组件
│   │   │   ├── Header/          # 顶部导航
│   │   │   ├── Sidebar/         # 侧边菜单
│   │   │   └── Loading/         # 加载组件
│   │   ├── micro/               # 微前端相关
│   │   │   ├── apps.js          # 子应用注册配置
│   │   │   ├── actions.js       # 全局状态管理
│   │   │   └── lifecycle.js     # 生命周期钩子
│   │   ├── utils/               # 工具函数
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── sub-app-xxx/                 # 子应用1（原项目改造）
├── sub-app-yyy/                 # 子应用2（原项目改造）
├── sub-app-zzz/                 # 子应用3（原项目改造）
├── sub-app-aaa/                 # 子应用4（原项目改造）
├── sub-app-bbb/                 # 子应用5（原项目改造）
│
├── shared/                      # 共享资源（可选）
│   ├── components/              # 共享组件
│   ├── utils/                   # 共享工具
│   └── styles/                  # 共享样式
│
├── package.json                 # 根目录配置
├── docker-compose.yml           # Docker 部署配置（可选）
└── README.md
```

---

## 三、主应用开发

### 3.1 创建主应用

```bash
# 创建主应用
npx create-react-app ehr-main
cd ehr-main

# 安装依赖
npm install qiankun react-router-dom
```

### 3.2 子应用注册配置

创建 `src/micro/apps.js`：

```javascript
/**
 * 子应用注册配置
 * 根据实际的子应用信息修改
 */
const microApps = [
  {
    name: 'sub-app-xxx',           // 子应用名称，需唯一
    entry: '//localhost:3001',     // 开发环境入口
    // entry: '//xxx.ehr.com',     // 生产环境入口
    container: '#subapp-viewport', // 挂载容器
    activeRule: '/xxx',            // 激活路由规则
    props: {                       // 传递给子应用的数据
      routerBase: '/xxx',          // 子应用路由前缀
    },
  },
  {
    name: 'sub-app-yyy',
    entry: '//localhost:3002',
    container: '#subapp-viewport',
    activeRule: '/yyy',
    props: {
      routerBase: '/yyy',
    },
  },
  // ... 其他子应用配置
];

export default microApps;
```

### 3.3 qiankun 初始化

创建 `src/micro/index.js`：

```javascript
import { registerMicroApps, start, addGlobalUncaughtErrorHandler } from 'qiankun';
import microApps from './apps';
import { initGlobalState } from './actions';

/**
 * 注册子应用
 */
export function registerApps() {
  registerMicroApps(microApps, {
    beforeLoad: [
      (app) => {
        console.log('[主应用] beforeLoad', app.name);
        // 可在此处添加 loading 状态
        return Promise.resolve();
      },
    ],
    beforeMount: [
      (app) => {
        console.log('[主应用] beforeMount', app.name);
        return Promise.resolve();
      },
    ],
    afterMount: [
      (app) => {
        console.log('[主应用] afterMount', app.name);
        // 关闭 loading 状态
        return Promise.resolve();
      },
    ],
    beforeUnmount: [
      (app) => {
        console.log('[主应用] beforeUnmount', app.name);
        return Promise.resolve();
      },
    ],
    afterUnmount: [
      (app) => {
        console.log('[主应用] afterUnmount', app.name);
        return Promise.resolve();
      },
    ],
  });

  // 全局错误处理
  addGlobalUncaughtErrorHandler((event) => {
    console.error('[主应用] 子应用加载失败', event);
    // 可在此处显示错误提示或降级页面
  });
}

/**
 * 启动 qiankun
 */
export function startQiankun() {
  start({
    prefetch: 'all',              // 预加载策略：'all' | 'first' | false
    sandbox: {
      experimentalStyleIsolation: true,  // 样式隔离
      // strictStyleIsolation: true,     // 严格样式隔离（Shadow DOM）
    },
    singular: true,               // 单实例模式
  });
}

/**
 * 初始化微前端
 */
export function initMicroFrontend() {
  initGlobalState();
  registerApps();
  startQiankun();
}
```

### 3.4 全局状态管理（跨应用通信）

创建 `src/micro/actions.js`：

```javascript
import { initGlobalState } from 'qiankun';

// 全局状态
const initialState = {
  user: null,           // 用户信息
  token: '',            // 登录令牌
  permissions: [],      // 权限列表
  theme: 'light',       // 主题
  collapsed: false,     // 侧边栏收起状态
};

let actions = null;

/**
 * 初始化全局状态
 */
export function initGlobalState() {
  actions = initGlobalState(initialState);

  // 主应用监听状态变化
  actions.onGlobalStateChange((state, prev) => {
    console.log('[主应用] 状态变化:', state, prev);
  });

  return actions;
}

/**
 * 获取 actions 实例
 */
export function getActions() {
  return actions;
}

/**
 * 设置全局状态
 */
export function setGlobalState(state) {
  if (actions) {
    actions.setGlobalState(state);
  }
}
```

### 3.5 主应用入口

修改 `src/index.js`：

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { initMicroFrontend } from './micro';
import './index.css';

// 初始化微前端
initMicroFrontend();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

---

## 四、子应用改造

### 4.1 改造步骤概览

对每个历史项目执行以下改造：

1. **安装/配置构建工具**（根据原项目情况选择）
2. **修改 webpack 输出配置**
3. **添加 public-path.js**
4. **导出 qiankun 生命周期函数**
5. **配置跨域（开发环境）**
6. **调整路由配置**

### 4.2 构建工具改造方案

#### 方案 A：Create React App 项目（使用 CRACO）

```bash
# 安装 CRACO
npm install @craco/craco --save-dev
```

创建 `craco.config.js`：

```javascript
const { name } = require('./package.json');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // 设置输出格式为 UMD
      webpackConfig.output.library = `${name}-[name]`;
      webpackConfig.output.libraryTarget = 'umd';
      webpackConfig.output.chunkLoadingGlobal = `webpackJsonp_${name}`;
      webpackConfig.output.globalObject = 'window';
      
      return webpackConfig;
    },
  },
  devServer: {
    port: 3001,  // 根据子应用分配不同端口
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    historyApiFallback: true,
  },
};
```

修改 `package.json` scripts：

```json
{
  "scripts": {
    "start": "craco start",
    "build": "craco build",
    "test": "craco test"
  }
}
```

#### 方案 B：Vite 项目

安装插件：

```bash
npm install vite-plugin-qiankun --save-dev
```

修改 `vite.config.js`：

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import qiankun from 'vite-plugin-qiankun';

export default defineConfig({
  plugins: [
    react(),
    qiankun('sub-app-name', {
      useDevMode: true,
    }),
  ],
  server: {
    port: 3001,
    cors: true,
    origin: 'http://localhost:3001',
  },
});
```

#### 方案 C：自定义 Webpack 项目

修改 `webpack.config.js`：

```javascript
const { name } = require('./package.json');

module.exports = {
  output: {
    library: `${name}-[name]`,
    libraryTarget: 'umd',
    chunkLoadingGlobal: `webpackJsonp_${name}`,
    globalObject: 'window',
  },
  devServer: {
    port: 3001,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    historyApiFallback: true,
  },
};
```

### 4.3 添加 public-path.js

创建 `src/public-path.js`：

```javascript
if (window.__POWERED_BY_QIANKUN__) {
  // eslint-disable-next-line no-undef
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
```

### 4.4 改造入口文件

修改 `src/index.js`：

```javascript
import './public-path';  // 必须在最顶部引入
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

let root = null;

/**
 * 渲染函数
 */
function render(props = {}) {
  const { container, routerBase } = props;
  const mountNode = container 
    ? container.querySelector('#root') 
    : document.querySelector('#root');
  
  root = ReactDOM.createRoot(mountNode);
  root.render(
    <BrowserRouter basename={window.__POWERED_BY_QIANKUN__ ? routerBase : '/'}>
      <App />
    </BrowserRouter>
  );
}

/**
 * 独立运行时直接渲染
 */
if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

/**
 * qiankun 生命周期钩子 - 初始化
 */
export async function bootstrap() {
  console.log('[子应用] bootstrap');
}

/**
 * qiankun 生命周期钩子 - 挂载
 */
export async function mount(props) {
  console.log('[子应用] mount', props);
  
  // 监听全局状态变化（可选）
  if (props.onGlobalStateChange) {
    props.onGlobalStateChange((state, prev) => {
      console.log('[子应用] 全局状态变化:', state, prev);
      // 可在此处更新子应用状态
    });
  }
  
  render(props);
}

/**
 * qiankun 生命周期钩子 - 卸载
 */
export async function unmount(props) {
  console.log('[子应用] unmount', props);
  if (root) {
    root.unmount();
    root = null;
  }
}

/**
 * qiankun 生命周期钩子 - 更新（可选）
 */
export async function update(props) {
  console.log('[子应用] update', props);
}
```

### 4.5 路由配置调整

子应用内部路由需要添加 `basename`：

```javascript
// 在 qiankun 环境下使用传入的 routerBase
// 独立运行时使用 '/'
<BrowserRouter basename={window.__POWERED_BY_QIANKUN__ ? props.routerBase : '/'}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/list" element={<List />} />
    <Route path="/detail/:id" element={<Detail />} />
  </Routes>
</BrowserRouter>
```

---

## 五、样式隔离方案

### 5.1 qiankun 内置方案

```javascript
start({
  sandbox: {
    // 方案1：实验性样式隔离（推荐）
    experimentalStyleIsolation: true,
    
    // 方案2：Shadow DOM 严格隔离
    // strictStyleIsolation: true,
  },
});
```

### 5.2 CSS 命名规范

建议子应用使用统一前缀：

```css
/* 子应用 xxx */
.xxx-container { }
.xxx-header { }
.xxx-button { }

/* 子应用 yyy */
.yyy-container { }
.yyy-header { }
.yyy-button { }
```

### 5.3 CSS Modules（推荐）

```javascript
// Component.module.css
.container { }
.button { }

// Component.jsx
import styles from './Component.module.css';

function Component() {
  return <div className={styles.container}></div>;
}
```

### 5.4 注意事项

- 避免使用全局样式选择器（如 `body`, `*`, `html`）
- 避免使用 `!important`
- 第三方组件库样式可能需要特殊处理

---

## 六、跨应用通信

### 6.1 通信方式对比

| 方式 | 场景 | 优点 | 缺点 |
|------|------|------|------|
| props | 主应用向子应用传递数据 | 简单直接 | 单向传递 |
| actions | 双向状态共享 | 官方推荐 | 有一定学习成本 |
| 自定义事件 | 子应用间通信 | 灵活 | 需要管理事件 |
| localStorage | 持久化数据 | 简单 | 非响应式 |

### 6.2 使用 actions 通信

**主应用设置状态：**

```javascript
import { setGlobalState } from './micro/actions';

// 设置用户信息
setGlobalState({
  user: { id: 1, name: '张三' },
  token: 'xxx-token',
});
```

**子应用监听状态：**

```javascript
export async function mount(props) {
  // 监听全局状态变化
  props.onGlobalStateChange((state, prev) => {
    console.log('全局状态变化:', state);
    // 更新子应用状态
  }, true);  // true 表示立即触发一次
  
  // 子应用修改全局状态
  props.setGlobalState({ theme: 'dark' });
}
```

### 6.3 使用自定义事件

```javascript
// 发送事件
window.dispatchEvent(new CustomEvent('ehr:message', {
  detail: { type: 'refresh', data: {} }
}));

// 监听事件
window.addEventListener('ehr:message', (event) => {
  console.log('收到消息:', event.detail);
});
```

---

## 七、公共依赖处理

### 7.1 方案对比

| 方案 | 说明 | 适用场景 |
|------|------|----------|
| 各自打包 | 子应用独立打包所有依赖 | 版本差异大、独立性要求高 |
| externals | 公共依赖由主应用提供 | 版本一致、体积敏感 |
| Module Federation | Webpack 5 模块联邦 | 复杂共享需求 |

### 7.2 使用 externals 共享 React

**主应用 index.html：**

```html
<script src="https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js"></script>
```

**子应用 webpack 配置：**

```javascript
module.exports = {
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
  },
};
```

### 7.3 建议

- **开发阶段**：各自打包，便于独立开发调试
- **生产阶段**：评估后决定是否使用 externals 优化

---

## 八、部署方案

### 8.1 部署架构

```
                    ┌─────────────────┐
                    │   Nginx 网关    │
                    │  (反向代理)      │
                    └────────┬────────┘
                             │
         ┌───────────────────┼───────────────────┐
         │                   │                   │
    ┌────▼────┐        ┌────▼────┐        ┌────▼────┐
    │ 主应用   │        │ 子应用1  │        │ 子应用2  │
    │ /       │        │ /xxx/   │        │ /yyy/   │
    └─────────┘        └─────────┘        └─────────┘
```

### 8.2 Nginx 配置示例

```nginx
server {
    listen 80;
    server_name ehr.company.com;

    # 主应用
    location / {
        root /data/ehr-main/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # 子应用1
    location /subapp/xxx/ {
        alias /data/sub-app-xxx/dist/;
        try_files $uri $uri/ /subapp/xxx/index.html;
        
        # 允许跨域
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods 'GET, POST, OPTIONS';
        add_header Access-Control-Allow-Headers 'DNT,X-Mx-ReqToken,Keep-Alive,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Authorization';
    }

    # 子应用2
    location /subapp/yyy/ {
        alias /data/sub-app-yyy/dist/;
        try_files $uri $uri/ /subapp/yyy/index.html;
        add_header Access-Control-Allow-Origin *;
    }

    # 其他子应用...
}
```

### 8.3 子应用 publicPath 配置

生产环境需要配置正确的 publicPath：

```javascript
// webpack 配置
module.exports = {
  output: {
    publicPath: process.env.NODE_ENV === 'production' 
      ? '//ehr.company.com/subapp/xxx/' 
      : '/',
  },
};
```

### 8.4 Docker 部署（可选）

```yaml
# docker-compose.yml
version: '3'
services:
  ehr-main:
    build: ./ehr-main
    ports:
      - "80:80"
    
  sub-app-xxx:
    build: ./sub-app-xxx
    ports:
      - "3001:80"
    
  sub-app-yyy:
    build: ./sub-app-yyy
    ports:
      - "3002:80"
```

---

## 九、迁移执行步骤

### 9.1 第一阶段：准备工作（1-2天）

- [ ] 分析 5 个历史项目的技术栈、构建工具、路由方案
- [ ] 确定各子应用的路由前缀和端口分配
- [ ] 创建统一的 EHR 工作台项目目录结构
- [ ] 准备开发环境和测试环境

### 9.2 第二阶段：主应用开发（2-3天）

- [ ] 创建主应用项目
- [ ] 实现统一的 Header 组件（包含用户信息、消息通知等）
- [ ] 实现侧边栏菜单组件
- [ ] 配置 qiankun 并注册所有子应用
- [ ] 实现全局状态管理（用户信息、Token、权限等）
- [ ] 实现统一的登录/登出逻辑
- [ ] 联调测试主应用功能

### 9.3 第三阶段：子应用改造（每个 1-2天，共 5-10天）

对每个子应用执行：

- [ ] 安装并配置构建工具（CRACO/Vite 插件）
- [ ] 添加 public-path.js
- [ ] 改造入口文件，导出生命周期函数
- [ ] 调整路由配置（添加 basename）
- [ ] 处理样式隔离问题
- [ ] 移除重复的登录逻辑（统一由主应用处理）
- [ ] 接入全局状态（用户信息、Token 等）
- [ ] 独立运行测试
- [ ] 集成到主应用测试

### 9.4 第四阶段：联调测试（2-3天）

- [ ] 各子应用功能回归测试
- [ ] 子应用切换测试
- [ ] 样式冲突排查
- [ ] 性能测试（首屏加载、子应用切换）
- [ ] 兼容性测试（浏览器兼容）
- [ ] 错误处理测试（子应用加载失败场景）

### 9.5 第五阶段：部署上线（1-2天）

- [ ] 配置生产环境 publicPath
- [ ] 配置 Nginx 反向代理
- [ ] 部署主应用和所有子应用
- [ ] 生产环境验证
- [ ] 监控告警配置

---

## 十、常见问题与解决方案

### 10.1 子应用加载失败

**问题**：子应用无法加载，控制台报跨域错误

**解决**：
1. 确认子应用 devServer 配置了 CORS headers
2. 确认子应用已启动且端口正确
3. 确认 entry 地址可访问

### 10.2 样式污染

**问题**：子应用样式影响主应用或其他子应用

**解决**：
1. 开启 `experimentalStyleIsolation`
2. 使用 CSS Modules
3. 添加统一的 CSS 前缀
4. 避免使用全局选择器

### 10.3 路由跳转问题

**问题**：子应用内部路由跳转异常

**解决**：
1. 确认 BrowserRouter 配置了正确的 basename
2. 子应用路由使用相对路径
3. 跨应用跳转使用 `history.pushState` 或主应用路由

### 10.4 子应用 unmount 后状态残留

**问题**：切换子应用后，之前的状态或定时器仍在运行

**解决**：
```javascript
export async function unmount(props) {
  // 清理定时器
  clearInterval(timer);
  // 取消网络请求
  controller.abort();
  // 移除事件监听
  window.removeEventListener('resize', handleResize);
  // 卸载 React
  root.unmount();
}
```

### 10.5 子应用静态资源 404

**问题**：子应用的图片、字体等静态资源加载失败

**解决**：
1. 确保 public-path.js 在入口文件最顶部引入
2. 静态资源使用相对路径或动态 publicPath
3. 生产环境配置正确的 publicPath

### 10.6 第三方库冲突

**问题**：不同子应用使用的第三方库版本冲突

**解决**：
1. 使用 sandbox 隔离（默认开启）
2. 如必要，升级到统一版本
3. 使用 externals 统一引入

---

## 十一、性能优化建议

### 11.1 预加载策略

```javascript
start({
  prefetch: 'all',      // 主应用加载完成后预加载所有子应用
  // prefetch: ['sub-app-xxx'],  // 只预加载指定子应用
});
```

### 11.2 子应用懒加载

```javascript
// 动态注册子应用
import { loadMicroApp } from 'qiankun';

const microApp = loadMicroApp({
  name: 'sub-app-xxx',
  entry: '//localhost:3001',
  container: '#subapp-viewport',
});
```

### 11.3 代码分割

子应用内部使用 React.lazy 进行代码分割：

```javascript
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Settings = React.lazy(() => import('./pages/Settings'));
```

### 11.4 资源压缩

确保生产构建启用：
- 代码压缩（Terser）
- CSS 压缩
- 图片压缩
- Gzip/Brotli 压缩

---

## 十二、端口和路由分配建议

| 子应用 | 开发端口 | 路由前缀 | 说明 |
|--------|---------|---------|------|
| ehr-main | 3000 | / | 主应用 |
| sub-app-xxx | 3001 | /xxx | 子应用1 |
| sub-app-yyy | 3002 | /yyy | 子应用2 |
| sub-app-zzz | 3003 | /zzz | 子应用3 |
| sub-app-aaa | 3004 | /aaa | 子应用4 |
| sub-app-bbb | 3005 | /bbb | 子应用5 |

---

## 十三、Checklist 清单

### 主应用 Checklist

- [ ] 安装 qiankun 依赖
- [ ] 创建子应用注册配置
- [ ] 实现 Header/Sidebar 组件
- [ ] 配置全局状态管理
- [ ] 实现统一登录/登出
- [ ] 配置路由
- [ ] 添加 Loading 组件
- [ ] 添加错误处理

### 子应用改造 Checklist（每个子应用）

- [ ] 配置构建工具（UMD 输出）
- [ ] 添加 public-path.js
- [ ] 导出 bootstrap/mount/unmount
- [ ] 配置开发服务器 CORS
- [ ] 调整路由 basename
- [ ] 移除独立登录逻辑
- [ ] 接入全局状态
- [ ] 处理静态资源路径
- [ ] 清理 unmount 时的副作用
- [ ] 独立运行测试
- [ ] 集成测试

---

## 十四、参考资源

- [qiankun 官方文档](https://qiankun.umijs.org/zh)
- [qiankun GitHub](https://github.com/umijs/qiankun)
- [微前端的核心价值](https://qiankun.umijs.org/zh/guide/tutorial)
- [CRA + CRACO 配置指南](https://craco.js.org/)
- [Vite + qiankun 插件](https://github.com/nicksrandall/vite-plugin-qiankun)

---

**文档版本**: v1.0  
**更新日期**: 2025年11月27日  

