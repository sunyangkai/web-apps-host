import React, { lazy } from 'react';

// 首页组件
const Home = lazy(() => import('../pages/Home'));

// 微应用容器组件
const UserApp = lazy(() => import('../containers/UserContainer'));
const SaleApp = lazy(() => import('../containers/SaleContainer'));

/**
 * 顶层路由配置
 *
 * Host 只负责顶层路由划分（哪个路径对应哪个微应用）
 * 子应用内部的详细路由由各自维护
 */
const routes = [
  {
    path: '/',
    exact: true,
    component: Home,
    meta: {
      title: '首页',
      description: '微前端系统首页',
    },
  },
  {
    path: '/user',
    component: UserApp,
    meta: {
      title: '用户管理',
      description: '用户管理模块',
      microApp: 'user', // 标识这是一个微应用
    },
  },
  {
    path: '/sale',
    component: SaleApp,
    meta: {
      title: '营销活动',
      description: '营销活动模块',
      microApp: 'sale', // 标识这是一个微应用
    },
  },
];

export default routes;
