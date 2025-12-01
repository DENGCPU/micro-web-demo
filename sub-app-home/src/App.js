// AIGC START
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="sub-app sub-app-home">
      <div className="page-header">
        <h1>🏠 首页</h1>
        <p className="subtitle">欢迎来到 qiankun 微前端 Demo</p>
      </div>
      
      <div className="content-grid">
        <div className="card">
          <div className="card-icon">📊</div>
          <h3>数据概览</h3>
          <p>查看系统整体运行数据和统计信息</p>
          <div className="card-stats">
            <span className="stat-number">1,234</span>
            <span className="stat-label">今日访问</span>
          </div>
        </div>
        
        <div className="card">
          <div className="card-icon">👥</div>
          <h3>用户统计</h3>
          <p>活跃用户数量和增长趋势</p>
          <div className="card-stats">
            <span className="stat-number">567</span>
            <span className="stat-label">活跃用户</span>
          </div>
        </div>
        
        <div className="card">
          <div className="card-icon">📦</div>
          <h3>产品数量</h3>
          <p>在售产品总数和库存情况</p>
          <div className="card-stats">
            <span className="stat-number">89</span>
            <span className="stat-label">在售产品</span>
          </div>
        </div>
        
        <div className="card">
          <div className="card-icon">⚡</div>
          <h3>系统状态</h3>
          <p>服务器运行状态和性能监控</p>
          <div className="card-stats">
            <span className="stat-number success">正常</span>
            <span className="stat-label">运行状态</span>
          </div>
        </div>
      </div>
      
      <div className="info-section">
        <h2>关于本 Demo</h2>
        <p>
          这是一个基于 qiankun 微前端框架构建的演示项目。
          当前页面是 <strong>sub-app-home</strong> 子应用，
          运行在端口 <code>3001</code>。
        </p>
        <p>
          你可以通过左侧菜单切换到其他子应用，体验微前端的应用切换功能。
        </p>
      </div>
    </div>
  );
}

export default App;
// AIGC END







