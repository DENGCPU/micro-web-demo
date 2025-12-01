// AIGC START
import './public-path';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

let root = null;

function render(props) {
  const { container } = props;
  const dom = container ? container.querySelector('#root') : document.querySelector('#root');
  root = ReactDOM.createRoot(dom);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// 独立运行时直接渲染
if (!window.__POWERED_BY_QIANKUN__) {
  render({});
}

// qiankun 生命周期钩子 - 启动
export async function bootstrap() {
  console.log('[sub-app-home] bootstrap');
}

// qiankun 生命周期钩子 - 挂载
export async function mount(props) {
  console.log('[sub-app-home] mount', props);
  render(props);
}

// qiankun 生命周期钩子 - 卸载
export async function unmount(props) {
  console.log('[sub-app-home] unmount', props);
  if (root) {
    root.unmount();
    root = null;
  }
}
// AIGC END







