import React, { useState, useEffect } from 'react';
import './App.css';

// 模拟产品数据
const mockProducts = [
  { id: 1, name: 'MacBook Pro 14"', category: '电脑', price: 14999, stock: 50, image: '💻', description: '搭载 M3 Pro 芯片，18GB 统一内存，512GB 固态硬盘，Liquid Retina XDR 显示屏' },
  { id: 2, name: 'iPhone 15 Pro', category: '手机', price: 8999, stock: 120, image: '📱', description: '钛金属设计，A17 Pro 芯片，4800万像素主摄，USB-C 接口' },
  { id: 3, name: 'AirPods Pro', category: '耳机', price: 1899, stock: 200, image: '🎧', description: '主动降噪，自适应音频，个性化空间音频，MagSafe 充电盒' },
  { id: 4, name: 'iPad Air', category: '平板', price: 4799, stock: 80, image: '📲', description: 'M1 芯片，10.9 英寸 Liquid Retina 显示屏，支持 Apple Pencil' },
  { id: 5, name: 'Apple Watch', category: '手表', price: 2999, stock: 150, image: '⌚', description: 'Series 9，GPS版，血氧监测，心率监测，运动追踪' },
  { id: 6, name: 'Magic Keyboard', category: '配件', price: 699, stock: 300, image: '⌨️', description: '带触控 ID 的妙控键盘，无线蓝牙连接，可充电' },
];

// 获取 URL 参数
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// 产品详情组件
function ProductDetail({ product, onBack }) {
  return (
    <div className="product-detail">
      <button className="btn-back" onClick={onBack}>
        ← 返回产品列表
      </button>
      
      <div className="detail-card">
        <div className="detail-image">{product.image}</div>
        <div className="detail-content">
          <h1 className="detail-name">{product.name}</h1>
          <span className="detail-category">{product.category}</span>
          <p className="detail-description">{product.description}</p>
          
          <div className="detail-info">
            <div className="info-item">
              <span className="info-label">价格</span>
              <span className="info-value price">¥{product.price.toLocaleString()}</span>
            </div>
            <div className="info-item">
              <span className="info-label">库存</span>
              <span className="info-value">{product.stock} 件</span>
            </div>
            <div className="info-item">
              <span className="info-label">产品ID</span>
              <span className="info-value">#{product.id}</span>
            </div>
          </div>
          
          <div className="detail-actions">
            <button className="btn-primary-large">编辑产品</button>
            <button className="btn-secondary-large">查看订单</button>
          </div>
        </div>
      </div>
      
      <div className="info-box">
        <p>
          💡 你从 <strong>用户管理</strong> 子应用跳转而来，当前查看的是产品 <code>#{product.id}</code> 的详情
        </p>
      </div>
    </div>
  );
}

// 产品列表组件
function ProductList({ products, viewMode, setViewMode, onViewDetail }) {
  return (
    <>
      <div className="page-header">
        <h1>📦 产品管理</h1>
        <p className="subtitle">管理在售产品和库存</p>
      </div>

      <div className="toolbar">
        <div className="toolbar-left">
          <button className="btn-primary">+ 添加产品</button>
          <span className="product-count">共 {products.length} 个产品</span>
        </div>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            网格
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            列表
          </button>
        </div>
      </div>

      <div className={`products-container ${viewMode}`}>
        {products.map(product => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => onViewDetail(product.id)}
          >
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <span className="product-category">{product.category}</span>
              <div className="product-details">
                <span className="product-price">¥{product.price.toLocaleString()}</span>
                <span className="product-stock">库存: {product.stock}</span>
              </div>
              <div className="product-actions">
                <button className="btn-edit" onClick={(e) => { e.stopPropagation(); }}>编辑</button>
                <button className="btn-delete" onClick={(e) => { e.stopPropagation(); }}>删除</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="info-box">
        <p>
          当前页面是 <strong>sub-app-product</strong> 子应用，运行在端口 <code>3003</code>
        </p>
      </div>
    </>
  );
}

function App() {
  const [products] = useState(mockProducts);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProductId, setSelectedProductId] = useState(null);

  // 监听 URL 变化，检查是否有产品 ID 参数
  useEffect(() => {
    const checkUrlParams = () => {
      const productId = getQueryParam('id');
      if (productId) {
        setSelectedProductId(parseInt(productId, 10));
      } else {
        setSelectedProductId(null);
      }
    };

    // 初始检查
    checkUrlParams();

    // 监听 popstate 事件（浏览器前进后退）
    window.addEventListener('popstate', checkUrlParams);

    return () => {
      window.removeEventListener('popstate', checkUrlParams);
    };
  }, []);

  // 查看产品详情
  const handleViewDetail = (productId) => {
    setSelectedProductId(productId);
    // 更新 URL
    const newUrl = window.__POWERED_BY_QIANKUN__ 
      ? `/product?id=${productId}` 
      : `?id=${productId}`;
    window.history.pushState(null, '', newUrl);
  };

  // 返回列表
  const handleBack = () => {
    setSelectedProductId(null);
    // 清除 URL 参数
    const newUrl = window.__POWERED_BY_QIANKUN__ ? '/product' : window.location.pathname;
    window.history.pushState(null, '', newUrl);
  };

  // 获取选中的产品
  const selectedProduct = products.find(p => p.id === selectedProductId);

  return (
    <div className="sub-app sub-app-product">
      {selectedProduct ? (
        <ProductDetail product={selectedProduct} onBack={handleBack} />
      ) : (
        <ProductList 
          products={products}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onViewDetail={handleViewDetail}
        />
      )}
    </div>
  );
}

export default App;



