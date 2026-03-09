# 路由配置说明

## 文件结构

```
src/
├── routes/
│   ├── index.js       # 路由配置文件
│   └── README.md      # 本文档
├── pages/
│   ├── Home.jsx       # 首页组件
│   └── Home.css       # 首页样式
└── App.jsx            # 主应用（使用路由配置）
```

## 路由配置格式

```javascript
const routes = [
  {
    path: '/',                    // 路由路径
    exact: true,                  // 是否精确匹配
    component: Home,              // 组件
    meta: {                       // 元信息（可选）
      title: '首页',
      description: '微前端系统首页',
    },
  },
];
```

## 当前路由

| 路径 | 组件 | 说明 |
|------|------|------|
| `/` | Home | 首页导航 |
| `/user` | UserList | 用户列表 |
| `/user/:id` | UserProfile | 用户详情 |
| `/sale` | CampaignList | 营销活动列表 |
| `/sale/:id` | CampaignDetail | 活动详情 |

## 添加新路由

### 1. 在 routes/index.js 中添加配置

```javascript
import React, { lazy } from 'react';

// 导入新组件
const ProductList = lazy(() => import('product/ProductList'));

const routes = [
  // ... 现有路由
  {
    path: '/product',
    component: ProductList,
    meta: {
      title: '商品管理',
      description: '商品列表和管理',
    },
  },
];
```

### 2. 在导航栏添加链接（App.jsx）

```javascript
<NavLink to="/product" activeClassName="active">
  商品管理
</NavLink>
```

### 3. 无需修改 Switch，自动生成路由

路由配置会自动通过 `routes.map()` 渲染到 Switch 中。

## 路由渲染逻辑

```javascript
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
```

**说明：**
- `exact` 为 true：不添加 `module-container` 样式（首页）
- `exact` 为 false 或 undefined：添加 `module-container` 样式（模块页面）

## 路由参数获取

### 在组件中获取路由参数

```javascript
import { useParams, useHistory, useLocation } from 'react-router-dom';

function UserProfile(props) {
  // 方式1：通过 props（render 模式）
  const { match, history, location } = props;
  const userId = match.params.id;

  // 方式2：通过 hooks
  const params = useParams();
  const history = useHistory();
  const location = useLocation();

  return <div>用户ID: {params.id}</div>;
}
```

## 路由跳转

### 声明式跳转

```javascript
import { Link } from 'react-router-dom';

<Link to="/user">去用户管理</Link>
<Link to="/user/123">查看用户123</Link>
<Link to={{ pathname: '/user', state: { from: 'home' } }}>
  带状态跳转
</Link>
```

### 编程式跳转

```javascript
import { useHistory } from 'react-router-dom';

function MyComponent() {
  const history = useHistory();

  const goToUser = () => {
    history.push('/user');
  };

  const goBack = () => {
    history.goBack();
  };

  const replace = () => {
    history.replace('/sale');
  };

  return (
    <div>
      <button onClick={goToUser}>去用户管理</button>
      <button onClick={goBack}>返回</button>
      <button onClick={replace}>替换到营销活动</button>
    </div>
  );
}
```

## 嵌套路由

如果需要在微应用内部实现嵌套路由：

```javascript
// routes/index.js
{
  path: '/user',
  component: UserApp,  // UserApp 内部可以有自己的路由
}

// UserApp 组件内部
function UserApp() {
  const { path } = useRouteMatch();

  return (
    <Switch>
      <Route exact path={path}>
        <UserList />
      </Route>
      <Route path={`${path}/:id`}>
        <UserProfile />
      </Route>
    </Switch>
  );
}
```

## 路由守卫

### 添加路由守卫

```javascript
// routes/index.js
const routes = [
  {
    path: '/admin',
    component: AdminPanel,
    meta: {
      requiresAuth: true,  // 需要认证
      roles: ['admin'],     // 需要的角色
    },
  },
];

// App.jsx
<Route
  path={route.path}
  render={(props) => {
    // 检查权限
    if (route.meta?.requiresAuth && !isAuthenticated()) {
      return <Redirect to="/login" />;
    }

    if (route.meta?.roles && !hasRole(route.meta.roles)) {
      return <div>无权限访问</div>;
    }

    return (
      <div className={route.exact ? '' : 'module-container'}>
        <route.component {...props} />
      </div>
    );
  }}
/>
```

## 404 页面

### 添加 404 路由

```javascript
// routes/index.js
import NotFound from '../pages/NotFound';

const routes = [
  // ... 其他路由

  // 404 必须放在最后
  {
    path: '*',
    component: NotFound,
    meta: {
      title: '页面未找到',
    },
  },
];
```

## 最佳实践

1. **路由配置集中管理**
   - 所有路由在 `routes/index.js` 中定义
   - 易于维护和查看

2. **组件懒加载**
   - 使用 `lazy(() => import(...))` 懒加载组件
   - 减少初始加载时间

3. **路由元信息**
   - 使用 `meta` 字段存储路由元信息
   - 可用于页面标题、权限控制等

4. **路由参数验证**
   - 在组件内部验证路由参数
   - 处理无效参数情况

5. **保持路由简洁**
   - 避免过深的嵌套路由
   - 合理拆分路由配置文件（如果路由很多）

## 动态路由配置

如果需要从后端加载路由配置：

```javascript
// routes/index.js
export async function loadRoutes() {
  const response = await fetch('/api/routes');
  const routeConfigs = await response.json();

  return routeConfigs.map(config => ({
    path: config.path,
    component: lazy(() => import(`${config.componentPath}`)),
    meta: config.meta,
  }));
}
```

## 总结

**优势：**
- ✅ 集中管理路由配置
- ✅ 易于添加、修改、删除路由
- ✅ 支持路由元信息
- ✅ 便于权限控制和路由守卫
- ✅ 代码更清晰、可维护性更好
