import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Switch, Link, NavLink } from 'react-router-dom';
import './App.css';

// 懒加载远程微应用
const UserApp = lazy(() => import('user/UserList'));
const UserProfile = lazy(() => import('user/UserProfile'));
const SaleApp = lazy(() => import('sale/CampaignList'));
const CampaignDetail = lazy(() => import('sale/CampaignDetail'));

// 懒加载共享组件
const Header = lazy(() => import('base/Header'));
const Button = lazy(() => import('base/Button'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <div className="host-app">
          {/* 顶部导航 */}
          <nav className="main-nav">
            <div className="nav-brand">
              <h1>微前端系统</h1>
            </div>
            <div className="nav-links">
              <NavLink exact to="/" activeClassName="active">
                首页
              </NavLink>
              <NavLink to="/user" activeClassName="active">
                用户管理
              </NavLink>
              <NavLink to="/sale" activeClassName="active">
                营销活动
              </NavLink>
            </div>
          </nav>

          {/* 内容区域 */}
          <div className="content">
            <Switch>
              {/* 首页 */}
              <Route exact path="/">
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
              </Route>

              {/* 用户管理模块 */}
              <Route path="/user">
                <div className="module-container">
                  <UserApp />
                </div>
              </Route>

              {/* 营销活动模块 */}
              <Route path="/sale">
                <div className="module-container">
                  <SaleApp />
                </div>
              </Route>
            </Switch>
          </div>
        </div>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
