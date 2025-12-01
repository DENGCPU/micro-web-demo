import React, { useState } from 'react';
import './App.css';

// 模拟产品数据（与 sub-app-product 保持一致）
const productMap = {
  1: { id: 1, name: 'MacBook Pro 14"', image: '💻' },
  2: { id: 2, name: 'iPhone 15 Pro', image: '📱' },
  3: { id: 3, name: 'AirPods Pro', image: '🎧' },
  4: { id: 4, name: 'iPad Air', image: '📲' },
  5: { id: 5, name: 'Apple Watch', image: '⌚' },
  6: { id: 6, name: 'Magic Keyboard', image: '⌨️' },
};

// 模拟用户数据（新增购买产品字段）
const mockUsers = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '活跃', purchasedProducts: [1, 2, 3] },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑', status: '活跃', purchasedProducts: [2, 5] },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '用户', status: '禁用', purchasedProducts: [4] },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', role: '用户', status: '活跃', purchasedProducts: [1, 4, 6] },
  { id: 5, name: '钱七', email: 'qianqi@example.com', role: '编辑', status: '活跃', purchasedProducts: [3, 5, 6] },
];

// 跳转到产品详情（跨子应用跳转）
const navigateToProduct = (productId) => {
  // 使用 history.pushState 触发主应用的路由变化
  window.history.pushState(null, '', `/product?id=${productId}`);
  // 触发 popstate 事件，让 qiankun 检测到路由变化
  window.dispatchEvent(new PopStateEvent('popstate'));
};

function App() {
  const [users] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.includes(searchTerm) || user.email.includes(searchTerm)
  );

  return (
    <div className="sub-app sub-app-user">
      <div className="page-header">
        <h1>👥 用户管理</h1>
        <p className="subtitle">管理系统用户和权限</p>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="搜索用户..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn-primary">+ 添加用户</button>
      </div>

      <div className="table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>姓名</th>
              <th>邮箱</th>
              <th>角色</th>
              <th>购买的产品</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  <div className="user-name">
                    <span className="avatar">{user.name[0]}</span>
                    {user.name}
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-tag role-${user.role}`}>{user.role}</span>
                </td>
                <td>
                  <div className="purchased-products">
                    {user.purchasedProducts.map(productId => {
                      const product = productMap[productId];
                      return product ? (
                        <span
                          key={productId}
                          className="product-tag"
                          onClick={() => navigateToProduct(productId)}
                          title={`点击查看 ${product.name} 详情`}
                        >
                          {product.image} {product.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                </td>
                <td>
                  <span className={`status-tag status-${user.status === '活跃' ? 'active' : 'disabled'}`}>
                    {user.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="btn-action">编辑</button>
                    <button className="btn-action btn-danger">删除</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="info-box">
        <p>
          当前页面是 <strong>sub-app-user</strong> 子应用，运行在端口 <code>3002</code>
        </p>
      </div>
    </div>
  );
}

export default App;

