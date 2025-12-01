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

if (!window.__POWERED_BY_QIANKUN__) {
  render({});
}

export async function bootstrap() {
  console.log('[sub-app-user] bootstrap');
}

export async function mount(props) {
  console.log('[sub-app-user] mount', props);
  render(props);
}

export async function unmount(props) {
  console.log('[sub-app-user] unmount', props);
  if (root) {
    root.unmount();
    root = null;
  }
}
// AIGC END







