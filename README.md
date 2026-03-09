# Host 主应用

## 介绍

Host 是微前端架构的主应用（容器应用），负责：
- 提供统一的导航和布局
- 加载和整合 user、sale 等微应用
- 实现无刷新的应用间跳转
- 管理共享依赖（React、React Router）

## 架构

```
http://localhost:3100/        - 首页（应用导航）
http://localhost:3100/user    - 用户管理模块
http://localhost:3100/sale    - 营销活动模块
```

## 运行

```bash
# 全本地开发
pnpm dev

# User 组开发（推荐）
pnpm dev:local-user

# Sale 组开发（推荐）
pnpm dev:local-sale

# 测试环境
pnpm dev:test

# 生产构建
pnpm build
```

详细说明请查看 [START_GUIDE.md](./START_GUIDE.md)

## 依赖的微应用

| 应用 | 端口 | 暴露组件 |
|------|------|---------|
| base | 3000 | Header, Button, utils, Tracker |
| user | 3001 | UserList, UserProfile |
| sale | 3002 | CampaignList, CampaignDetail |

**重要：** 启动 host 之前，必须先启动所有依赖的微应用（base、user、sale）

## 完整启动流程

```bash
# 方式1：使用 Turborepo 同时启动所有应用
pnpm dev

# 方式2：分别启动（用于调试）
# 终端1
cd packages/base && pnpm dev

# 终端2
cd packages/user && pnpm dev

# 终端3
cd packages/sale && pnpm dev

# 终端4
cd packages/host && pnpm dev
```

然后访问：http://localhost:3100

## 路由配置

```javascript
// 首页
<Route exact path="/">
  <Home />
</Route>

// 用户管理
<Route path="/user">
  <UserApp />  // 加载 user@http://localhost:3001/remoteEntry.js
</Route>

// 营销活动
<Route path="/sale">
  <SaleApp />  // 加载 sale@http://localhost:3002/remoteEntry.js
</Route>
```

## 环境配置

使用自定义脚本管理环境配置，无需手动编辑 .env 文件。

配置文件：`config/remotes.config.js`

```javascript
const DOMAIN_MAP = {
  local: 'http://localhost',
  test: 'http://test.example.com',
  staging: 'http://staging.example.com',
  production: 'https://cdn.example.com',
};
```

启动命令会自动生成临时配置文件 `.env.temp`

## 添加新微应用

1. 在 `webpack.config.js` 中添加 remote：

```javascript
remotes: {
  base: process.env.REMOTE_BASE_URL,
  user: process.env.REMOTE_USER_URL,
  sale: process.env.REMOTE_SALE_URL,
  newApp: 'newApp@http://localhost:3003/remoteEntry.js', // 新增
}
```

2. 在 `App.jsx` 中添加路由：

```javascript
const NewApp = lazy(() => import('newApp/SomeComponent'));

<Route path="/new">
  <NewApp />
</Route>
```

3. 在导航中添加链接：

```javascript
<NavLink to="/new" activeClassName="active">
  新应用
</NavLink>
```

## 技术栈

- React 16.14.0
- React Router DOM 5.3.4
- Webpack 5 Module Federation
- dotenv-webpack（环境变量管理）
