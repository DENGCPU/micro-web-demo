// AIGC START
const { name } = require('./package.json');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.output.library = `${name}-[name]`;
      webpackConfig.output.libraryTarget = 'umd';
      webpackConfig.output.chunkLoadingGlobal = `webpackJsonp_${name}`;
      webpackConfig.output.globalObject = 'window';
      
      return webpackConfig;
    },
  },
  devServer: {
    port: 3003,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    historyApiFallback: true,
    hot: true,
    liveReload: true,
  },
};
// AIGC END







