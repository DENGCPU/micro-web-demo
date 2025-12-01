// AIGC START
const { name } = require('./package.json');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // 设置输出为 umd 格式
      webpackConfig.output.library = `${name}-[name]`;
      webpackConfig.output.libraryTarget = 'umd';
      // 允许跨域获取
      webpackConfig.output.chunkLoadingGlobal = `webpackJsonp_${name}`;
      webpackConfig.output.globalObject = 'window';
      
      return webpackConfig;
    },
  },
  devServer: {
    port: 3001,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    historyApiFallback: true,
    hot: true,
    liveReload: true,
  },
};
// AIGC END







