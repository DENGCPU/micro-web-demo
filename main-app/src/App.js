import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { registerMicroApps, start } from 'qiankun';
import { getGlobalActions, setGlobalState } from './utils/globalState';
import './App.css';

// 子应用配置
const microApps = [
  {
    name: 'sub-app-home',
    entry: '//localhost:3001',
    container: '#subapp-container',
    activeRule: '/home',
  },
  {
    name: 'sub-app-user',
    entry: '//localhost:3002',
    container: '#subapp-container',
    activeRule: '/user',
  },
  {
    name: 'sub-app-product',
    entry: '//localhost:3003',
    container: '#subapp-container',
    activeRule: '/product',
  },
  {
    name: 'sub-app-settings',
    entry: '//localhost:3004',
    container: '#subapp-container',
    activeRule: '/settings',
  },
];

// 菜单配置（key 用于国际化）
const menuItems = [
  { path: '/home', key: 'home', icon: '🏠' },
  { path: '/user', key: 'user', icon: '👥' },
  { path: '/product', key: 'product', icon: '📦' },
  { path: '/settings', key: 'settings', icon: '⚙️' },
];

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || 'zh');

  useEffect(() => {
    // 获取全局状态 actions，用于向子应用传递状态
    const actions = getGlobalActions();
    
    // 注册子应用，并传递全局状态
    registerMicroApps(
      microApps.map((app) => ({
        ...app,
        props: {
          // 传递全局状态管理方法给子应用
          getGlobalState: actions?.getGlobalState,
          setGlobalState: actions?.setGlobalState,
          onGlobalStateChange: actions?.onGlobalStateChange,
        },
      })),
      {
        beforeLoad: (app) => {
          console.log('beforeLoad', app.name);
          return Promise.resolve();
        },
        beforeMount: (app) => {
          console.log('beforeMount', app.name);
          return Promise.resolve();
        },
        afterMount: (app) => {
          console.log('afterMount', app.name);
          return Promise.resolve();
        },
        beforeUnmount: (app) => {
          console.log('beforeUnmount', app.name);
          return Promise.resolve();
        },
        afterUnmount: (app) => {
          console.log('afterUnmount', app.name);
          return Promise.resolve();
        },
      }
    );

    // 启动 qiankun
    start({
      prefetch: true, // 预加载
      sandbox: {
        experimentalStyleIsolation: true, // 样式隔离
      },
    });

    // 默认跳转到首页
    if (location.pathname === '/') {
      navigate('/home');
    }
  }, [location.pathname, navigate]);

  // 监听语言变化，同步到全局状态
  useEffect(() => {
    const handleLanguageChange = (lng) => {
      setCurrentLang(lng);
      // 同步语言到全局状态，让子应用也能获取到
      setGlobalState({ locale: lng });
    };

    i18n.on('languageChanged', handleLanguageChange);
    
    // 初始化时同步语言到全局状态
    setGlobalState({ locale: i18n.language });

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  // 切换语言
  const handleLanguageSwitch = () => {
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    i18n.changeLanguage(newLang);
  };

  const handleMenuClick = (path) => {
    navigate(path);
  };

  return (
    <div className="main-app">
      {/* 顶部 Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🚀</span>
          <span className="logo-text">{t('header.logo')}</span>
        </div>
        <div className="header-right">
          <span className="user-info">{t('header.welcome')}</span>
          <button 
            className="language-switch" 
            onClick={handleLanguageSwitch}
            title={t('language.switch')}
          >
            {currentLang === 'zh' ? '🌐 EN' : '🌐 中文'}
          </button>
        </div>
      </header>

      <div className="main-content">
        {/* 左侧菜单栏 */}
        <aside className="sidebar">
          <nav className="menu">
            {menuItems.map((item) => (
              <div
                key={item.path}
                className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => handleMenuClick(item.path)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-name">{t(`menu.${item.key}`)}</span>
              </div>
            ))}
          </nav>
        </aside>

        {/* 子应用容器 */}
        <main className="content">
          <div id="subapp-container" className="subapp-container"></div>
        </main>
      </div>
    </div>
  );
}

export default App;



