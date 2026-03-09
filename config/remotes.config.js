/**
 * 微前端远程模块配置
 * 通过环境变量控制不同环境的域名
 */

// 环境域名映射
const DOMAIN_MAP = {
  local: 'http://localhost',
  dev: 'http://dev.example.com',
  test: 'http://test.example.com',
  staging: 'http://staging.example.com',
  production: 'https://cdn.example.com',
};

// 模块端口配置
const MODULE_PORTS = {
  base: 3000,
  user: 3001,
  sale: 3002,
};

/**
 * 生成远程模块配置
 * @param {Object} options
 * @param {string} options.env - 环境 (local|dev|test|staging|production)
 * @param {string} options.localModule - 本地开发的模块名
 * @returns {Object} remotes 配置
 */
function generateRemotes({ env = 'local', localModule = null } = {}) {
  const domain = DOMAIN_MAP[env] || DOMAIN_MAP.local;
  const remotes = {};

  Object.entries(MODULE_PORTS).forEach(([name, port]) => {
    // 如果是本地开发模块，使用 localhost
    const isLocal = localModule === name || env === 'local';
    const moduleDomain = isLocal ? DOMAIN_MAP.local : domain;

    // 生产环境使用 CDN 路径
    if (env === 'production' && !isLocal) {
      remotes[name] = `${name}@${moduleDomain}/${name}/remoteEntry.js`;
    } else {
      remotes[name] = `${name}@${moduleDomain}:${port}/remoteEntry.js`;
    }
  });

  return remotes;
}

/**
 * 转换为 JSON 字符串格式（用于 .env 文件）
 */
function toEnvString(remotes) {
  return JSON.stringify(remotes);
}

/**
 * 打印配置信息
 */
function printConfig({ env, localModule, remotes }) {
  console.log('\n🚀 Host 启动配置:');
  console.log(`   环境: ${env}`);
  console.log(`   本地模块: ${localModule || '全部'}`);
  console.log('');
  console.log('📦 远程模块配置:');

  Object.entries(remotes).forEach(([name, url]) => {
    const isLocal = url.includes('localhost');
    const tag = isLocal ? '(本地)' : '(远程)';
    console.log(`   ${name.padEnd(6)}: ${url} ${tag}`);
  });
  console.log('');
}

module.exports = {
  DOMAIN_MAP,
  MODULE_PORTS,
  generateRemotes,
  toEnvString,
  printConfig,
};
