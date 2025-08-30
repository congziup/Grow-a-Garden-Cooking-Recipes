# Grow a Garden Cooking Recipes

这是一个基于Next.js构建的Web应用，用于快速计算人体体表面积。本项目同时作为一个现代化的Next.js项目模板，集成了多项实用功能。

## 技术栈

- [Next.js](https://nextjs.org) v14.0.4 - React框架ceff
- [React](https://reactjs.org) v18.2.0 - 用户界面库
- [TailwindCSS](https://tailwindcss.com) v3.3.6 - CSS框架
- [next-intl](https://next-intl-docs.vercel.app) v3.9.1 - 国际化支持
- [next-themes](https://github.com/pacocoursey/next-themes) v0.4.6 - 主题切换
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) v4.4.1 - MDX支持
- [@vercel/speed-insights](https://vercel.com/docs/speed-insights) v1.2.0 - 性能监控

## 开发依赖

- autoprefixer v10.4.16
- postcss v8.4.32
- postcss-import v16.1.0

## 功能特性

1. **国际化支持**
   - 内置多语言切换功能
   - 支持中文、英文、西班牙语和葡萄牙语
   - 基于next-intl的路由级别语言切换

2. **主题系统**
   - 支持亮色/暗色主题切换
   - 自动识别系统主题偏好
   - 主题持久化存储

3. **MDX内容支持**
   - 支持Markdown和React组件混合编写
   - 内置代码高亮功能
   - 支持动态导入MDX内容

4. **性能优化**
   - 集成Vercel Speed Insights性能监控
   - 自动图片优化
   - 路由预加载

5. **SEO优化**
   - 自动生成sitemap
   - 内置robots.txt配置
   - 页面元数据优化

## 项目模板使用

1. 克隆项目：

```bash
git clone https://github.com/yourusername/BSA-Calculator.git your-project-name
cd your-project-name
```

2. 修改项目配置：
   - 更新`package.json`中的项目名称和版本
   - 根据需要调整`next.config.js`配置
   - 配置国际化语言文件（`src/messages/`目录）

3. 安装依赖：

```bash
npm install
```

4. 启动开发服务器：

```bash
npm run dev
```

5. 在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 构建部署

1. 构建生产版本：

```bash
npm run build
```

2. 启动生产服务器：

```bash
npm start
```

## 目录结构

```
├── public/          # 静态资源
├── src/
│   ├── app/         # 应用主目录
│   ├── components/  # 共享组件
│   ├── i18n/        # 国际化配置
│   ├── messages/    # 语言文件
│   └── utils/       # 工具函数
```

## 许可证

MIT
