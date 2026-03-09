import React, { Suspense } from 'react';
import { BrowserRouter, Route, Switch, NavLink } from 'react-router-dom';
import routes from './routes';
import './App.css';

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
              {routes.map((route, index) => (
                <Route
                  key={index}
                  path={route.path}
                  exact={route.exact}
                  render={(props) => (
                    <div className={route.exact ? '' : 'module-container'}>
                      <route.component {...props} />
                    </div>
                  )}
                />
              ))}
            </Switch>
          </div>
        </div>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
