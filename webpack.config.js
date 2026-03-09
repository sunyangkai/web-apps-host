const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const Dotenv = require('dotenv-webpack');
const path = require('path');

module.exports = (env = {}) => {
  // 环境配置
  const NODE_ENV = process.env.NODE_ENV || 'development';

  // 支持自定义 env 文件（优先级最高）
  const envFile = env.envFile || `.env.${NODE_ENV}`;
  const envPath = path.resolve(__dirname, envFile);

  // 加载环境变量
  require('dotenv').config({ path: envPath });

  console.log('\n🚀 Host 启动配置:');
  console.log(`   环境文件: ${envFile}`);
  console.log(`   本地模块: ${process.env.LOCAL_MODULE || '无'}`);
  console.log(`   PUBLIC_PATH: ${process.env.PUBLIC_PATH}\n`);

  // 解析 REMOTES 配置
  const getRemotes = () => {
    const remotesStr = process.env.REMOTES;
    if (remotesStr) {
      try {
        const remotes = JSON.parse(remotesStr);
        console.log('📦 远程模块配置:');
        Object.entries(remotes).forEach(([name, url]) => {
          const isLocal = url.includes('localhost');
          console.log(`   ${name}: ${url} ${isLocal ? '(本地)' : '(远程)'}`);
        });
        console.log('');
        return remotes;
      } catch (error) {
        console.warn('⚠️  Failed to parse REMOTES:', error);
      }
    }

    // 默认配置
    return {
      base: 'base@http://localhost:3000/remoteEntry.js',
      user: 'user@http://localhost:3001/remoteEntry.js',
      sale: 'sale@http://localhost:3002/remoteEntry.js',
    };
  };

  return {
    entry: './src/index.js',
    mode: NODE_ENV === 'production' ? 'production' : 'development',
    devServer: {
      static: {
        directory: path.join(__dirname, 'dist'),
      },
      host: '0.0.0.0',
      port: 3100,
      hot: true,
      historyApiFallback: true, // 支持 React Router
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
    output: {
      publicPath: process.env.PUBLIC_PATH || 'http://localhost:3100/',
      clean: true,
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env', '@babel/preset-react'],
            },
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new Dotenv({
        path: envPath,
        safe: false,
        systemvars: true,
      }),
      new ModuleFederationPlugin({
        name: 'host',
        remotes: getRemotes(),
        shared: {
          react: {
            singleton: true,
            requiredVersion: '^16.14.0',
          },
          'react-dom': {
            singleton: true,
            requiredVersion: '^16.14.0',
          },
          'react-router-dom': {
            singleton: true,
          },
        },
      }),
      new HtmlWebpackPlugin({
        template: './public/index.html',
      }),
    ],
  };
};
