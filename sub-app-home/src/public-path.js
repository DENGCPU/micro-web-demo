// AIGC START
// 动态设置 publicPath，在 qiankun 环境下使用注入的 publicPath
if (window.__POWERED_BY_QIANKUN__) {
  // eslint-disable-next-line no-undef
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
// AIGC END







