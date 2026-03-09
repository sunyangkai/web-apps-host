import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Header = lazy(() => import('base/Header'));

function Home() {
  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <div className="home">
        <Header
          title="欢迎使用微前端系统"
          subtitle="基于 React 16 + Module Federation 构建"
        />
        <div className="cards">
          <Link to="/user" className="card">
            <div className="card-icon">👥</div>
            <h3>用户管理</h3>
            <p>管理用户信息、权限和配置</p>
            <span className="card-arrow">→</span>
          </Link>
          <Link to="/sale" className="card">
            <div className="card-icon">📢</div>
            <h3>营销活动</h3>
            <p>创建和管理营销活动</p>
            <span className="card-arrow">→</span>
          </Link>
        </div>
      </div>
    </Suspense>
  );
}

export default Home;
