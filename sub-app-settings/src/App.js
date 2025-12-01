// AIGC START
import React, { useState } from 'react';
import './App.css';

function App() {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    autoSave: true,
    language: 'zh-CN',
    theme: 'default',
  });

  const handleToggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSelect = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="sub-app sub-app-settings">
      <div className="page-header">
        <h1>⚙️ 系统设置</h1>
        <p className="subtitle">配置系统参数和个人偏好</p>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h2 className="section-title">外观设置</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-icon">🌙</span>
              <div className="setting-text">
                <h3>深色模式</h3>
                <p>开启后界面将使用深色主题</p>
              </div>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={settings.darkMode}
                onChange={() => handleToggle('darkMode')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-icon">🎨</span>
              <div className="setting-text">
                <h3>主题颜色</h3>
                <p>选择系统的主题配色方案</p>
              </div>
            </div>
            <select 
              value={settings.theme}
              onChange={(e) => handleSelect('theme', e.target.value)}
              className="select-input"
            >
              <option value="default">默认主题</option>
              <option value="blue">蓝色主题</option>
              <option value="green">绿色主题</option>
              <option value="purple">紫色主题</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2 className="section-title">通知设置</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-icon">🔔</span>
              <div className="setting-text">
                <h3>消息通知</h3>
                <p>接收系统消息和提醒</p>
              </div>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={settings.notifications}
                onChange={() => handleToggle('notifications')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h2 className="section-title">系统设置</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-icon">💾</span>
              <div className="setting-text">
                <h3>自动保存</h3>
                <p>自动保存您的操作和数据</p>
              </div>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={settings.autoSave}
                onChange={() => handleToggle('autoSave')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-icon">🌐</span>
              <div className="setting-text">
                <h3>语言</h3>
                <p>选择系统显示语言</p>
              </div>
            </div>
            <select 
              value={settings.language}
              onChange={(e) => handleSelect('language', e.target.value)}
              className="select-input"
            >
              <option value="zh-CN">简体中文</option>
              <option value="zh-TW">繁體中文</option>
              <option value="en-US">English</option>
              <option value="ja-JP">日本語</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2 className="section-title">关于</h2>
          <div className="about-info">
            <p><strong>应用名称：</strong>qiankun 微前端 Demo</p>
            <p><strong>当前子应用：</strong>sub-app-settings</p>
            <p><strong>运行端口：</strong><code>3004</code></p>
            <p><strong>版本：</strong>1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
// AIGC END







