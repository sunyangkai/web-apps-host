import React, { Suspense, lazy } from 'react';

// 从 user 微应用导入 App 组件（包含内部路由）
const UserApp = lazy(() => import('user/App'));

/**
 * User 微应用容器
 *
 * 职责：
 * - 加载 user 微应用的 App 组件
 * - 提供加载状态
 * - user 微应用内部的路由由 user/App 自己管理
 */
function UserContainer() {
  return (
    <div className="micro-app-container">
      <Suspense fallback={<div className="loading">加载用户模块...</div>}>
        <UserApp />
      </Suspense>
    </div>
  );
}

export default UserContainer;
