# 🎂 实时生日派对 (Real-time Birthday Party)

一个基于 React + Node.js + WebSocket 的实时互动生日庆祝平台。亲友们可以实时加入派对，发送弹幕祝福、赠送虚拟礼物，与寿星一起庆祝！

## ✨ 功能特性

- **🎭 角色选择**
  - **我是寿星** 👑：需要输入专属暗号（默认密码：`happy`）进入。拥有“吹蜡烛”、“许愿”的专属权限，并能接收全屏祝福。
  - **我是访客** 🎉：无需密码直接进入。可以查看实时互动的生日蛋糕，发送弹幕祝福，赠送各种动态礼物。

- **⚡ 实时互动**
  - **在线人数统计**：实时显示当前同时在线参与派对的亲友数量。
  - **实时弹幕**：发送的祝福语会即时在所有人的屏幕上滚动播放。
  - **礼物特效**：支持发送爱心 ❤️、礼物 🎁、烟花 🎇、香槟 🥂 等特效，所有客户端实时同步展示。

- **🎨 沉浸式体验**
  - **互动蛋糕**：精致的 SVG 蛋糕与烛光动画。
  - **流畅动画**：使用 Framer Motion 打造的丝滑交互效果。
  - **响应式设计**：适配桌面端和移动端访问。

## 🛠️ 技术栈

- **前端**：React 19, Vite, Tailwind CSS, Framer Motion, Lucide React
- **后端**：Node.js, Express, WebSocket (`ws`)
- **部署**：Docker, Docker Compose, Nginx (动静分离)

## 🚀 快速开始

### 本地开发环境

1.  **安装依赖**
    ```bash
    npm install
    ```

2.  **启动后端服务**
    启动 WebSocket 服务器和 API 服务：
    ```bash
    npm run server
    ```
    *服务默认运行在 `8080` 端口。*

3.  **启动前端开发服务器**
    在新的终端窗口中运行：
    ```bash
    npm run dev
    ```
    *访问终端显示的本地地址（通常是 `http://localhost:3000`）。*

### 🐳 Docker 部署

本项目已配置好 Docker 和 Nginx，支持一键部署。架构采用 Nginx 处理静态资源并反向代理 WebSocket 连接。

1.  **构建并启动服务**
    ```bash
    docker-compose up --build -d
    ```

2.  **访问应用**
    浏览器直接访问：`http://localhost`

3.  **停止服务**
    ```bash
    docker-compose down
    ```

## 📂 项目结构

```
.
├── components/          # React 组件
│   ├── Cake.tsx         # 蛋糕组件
│   ├── ControlPanel.tsx # 底部控制面板
│   ├── DanmakuLayer.tsx # 弹幕渲染层
│   └── GiftOverlay.tsx  # 礼物特效层
├── App.tsx              # 主应用逻辑 & 状态管理
├── server.js            # Node.js 后端 (Express + WebSocket)
├── Dockerfile           # 容器构建配置
├── docker-compose.yml   # 容器编排配置
├── nginx.conf           # Nginx 配置文件 (反向代理设置)
└── ...
```

## 📝 配置说明

- **寿星密码**：默认为 `happy`，可在 `App.tsx` 中的 `handleStarLogin` 函数里修改。
- **WebSocket 路径**：
  - 开发环境：`ws://localhost:8080/ws`
  - 生产环境：自动适配当前域名，路径为 `/ws` (由 Nginx 代理到后端)。
