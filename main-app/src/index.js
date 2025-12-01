// AIGC START
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './i18n'; // 初始化国际化
import { initGlobalStateManager } from './utils/globalState'; // 初始化全局状态
import './index.css';

// 初始化全局状态管理（用于父子应用通信）
initGlobalStateManager();
// AIGC END

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);



