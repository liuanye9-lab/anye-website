# 安野空间 · Anye Website (`anye.space`)

> **自主地生活，自由地创造。** / *Live with agency. Create with freedom.*  
> 心有所安，志在旷野 · 随遇而安 × 野蛮生长 × 以终为始

安野（Anye）的个人数字空间与品牌设计资产库。

## 技术栈与架构

- **Frontend**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- **Brand System**: [Design.md](./Design.md) (V4.1) & [`brand/`](./brand/)（`Anye` 手写签名标识、旷野绿徽章、深墨 / 暖白双色灯光主题、人文编辑部混排）
- **Site IP**: 光核小灵 · Orbling（可拖拽/互动桌宠与全站微元素）
- **Agent Access**: [`public/llms.txt`](./public/llms.txt)

## 本地开发与构建

```bash
npm install
npm run dev       # 本地预览 http://localhost:5173
npm run build     # TypeScript 检查 + Vite 生产打包至 dist/
npm run preview   # 本地预览生产包
```

## 部署

- **阿里云服务器（ECS / 轻量应用服务器）**：构建 `dist/` 上传至服务器，配合 [`deploy/nginx-anye.space.conf`](./deploy/nginx-anye.space.conf) 托管 `anye.space`。
- **Vercel**：关联本仓库即可自动构建部署，[`vercel.json`](./vercel.json) 已配置 SPA 路由重写。
