import React, { lazy } from 'react';

// 懒加载远程微应用组件
const UserList = lazy(() => import('user/UserList'));
const UserProfile = lazy(() => import('user/UserProfile'));
const CampaignList = lazy(() => import('sale/CampaignList'));
const CampaignDetail = lazy(() => import('sale/CampaignDetail'));

// 懒加载共享组件
const Header = lazy(() => import('base/Header'));

// 首页组件
const Home = lazy(() => import('../pages/Home'));

/**
 * 路由配置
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
    component: UserList,
    meta: {
      title: '用户管理',
      description: '用户列表和管理',
    },
  },
  {
    path: '/user/:id',
    component: UserProfile,
    meta: {
      title: '用户详情',
      description: '查看用户详细信息',
    },
  },
  {
    path: '/sale',
    component: CampaignList,
    meta: {
      title: '营销活动',
      description: '营销活动列表',
    },
  },
  {
    path: '/sale/:id',
    component: CampaignDetail,
    meta: {
      title: '活动详情',
      description: '查看活动详细信息',
    },
  },
];

export default routes;
