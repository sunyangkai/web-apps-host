import React, { Suspense, lazy } from 'react';

// 从 sale 微应用导入 App 组件（包含内部路由）
const SaleApp = lazy(() => import('sale/App'));

/**
 * Sale 微应用容器
 *
 * 职责：
 * - 加载 sale 微应用的 App 组件
 * - 提供加载状态
 * - sale 微应用内部的路由由 sale/App 自己管理
 */
function SaleContainer() {
  return (
    <div className="micro-app-container">
      <Suspense fallback={<div className="loading">加载营销模块...</div>}>
        <SaleApp />
      </Suspense>
    </div>
  );
}

export default SaleContainer;
