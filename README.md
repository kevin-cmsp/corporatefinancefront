# 智能对话机器人前端项目

## 项目介绍

这是一个基于 Vue3 + Vite 开发的智能对话机器人前端项目，实现了用户与后端 API 的交互界面，支持 Markdown 渲染和消息历史记录。

### 功能特性

- 实时对话界面：左侧显示服务器回复，右侧显示用户消息
- 消息发送：支持点击按钮和回车键发送
- Markdown 渲染：自动检测并渲染 Markdown 内容
- 纯文本处理：支持换行符和普通文本显示
- 消息历史：按时间顺序展示对话记录
- 错误处理：服务器异常时显示友好提示

## 技术栈

| 类别 | 技术选型 | 说明 |
|------|--------|------|
| 框架 | Vue3 + Composition API | 使用最新 Vue3 开发模式 |
| 构建工具 | Vite | 快速启动、热更新 |
| UI 框架 | Element Plus | 提供按钮、输入框等组件样式 |
| 状态管理 | Pinia | 全局状态管理（对话历史） |
| HTTP 请求 | Axios | 发送 POST 请求至后端 API |
| Markdown 渲染 | Marked | 将 Markdown 转为 HTML 并安全渲染 |
| CSS 预处理器 | SCSS | 支持变量、嵌套、模块化 |

## 项目结构

```
src/
├── assets/              # 静态资源
│   └── styles.scss      # 全局样式
├── components/          # 组件
│   └── Chat.vue         # 主聊天组件
├── store/               # 状态管理
│   └── chatStore.ts     # Pinia 状态存储
├── api/                 # API 封装
│   └── chatApi.ts       # 聊天 API 请求
├── utils/               # 工具函数
│   └── markdownRenderer.ts  # Markdown 渲染工具
├── App.vue              # 根组件
└── main.ts              # 入口文件
```

## 安装与运行

### 1. 安装依赖

```bash
npm install
```

### 2. 开发环境启动

```bash
npm run dev
```

开发服务器将在 `http://localhost:3000` 启动，并自动打开浏览器。

### 3. 生产环境构建

```bash
npm run build
```

构建产物将生成在 `dist` 目录中，可用于部署到生产环境。

### 4. 预览生产构建

```bash
npm run preview
```

预览构建后的应用，默认端口为 `4173`。

## 代码说明

### 1. 入口文件 (`src/main.ts`)

- 初始化 Vue 应用
- 注册 Pinia 状态管理
- 注册 Element Plus UI 框架
- 导入全局样式

### 2. 根组件 (`src/App.vue`)

- 引入并使用 Chat 组件
- 作为应用的主容器

### 3. 主聊天组件 (`src/components/Chat.vue`)

- 对话历史展示：按时间顺序显示消息，左侧为服务器回复，右侧为用户消息
- 输入区域：包含文本输入框和发送按钮
- 发送逻辑：处理用户输入，发送请求到后端 API，处理响应
- 滚动控制：自动滚动到最新消息

### 4. 状态管理 (`src/store/chatStore.ts`)

- 维护对话历史数组
- 提供添加用户消息和 AI 回复的方法
- 支持清空聊天历史

### 5. API 封装 (`src/api/chatApi.ts`)

- 封装发送聊天请求的方法
- 处理请求参数和响应
- 错误处理

### 6. Markdown 渲染工具 (`src/utils/markdownRenderer.ts`)

- 检查内容是否为 Markdown 格式
- 渲染 Markdown 内容为 HTML
- 处理纯文本内容

### 7. 全局样式 (`src/assets/styles.scss`)

- 定义聊天界面的布局和样式
- 消息气泡样式
- Markdown 渲染样式
- 响应式设计

## 后端 API

项目使用以下后端 API：

- **地址**：`http://localhost:8080/api/chat`
- **方法**：POST
- **请求体**：`{ "message": "用户输入的内容" }`
- **响应**：`{ "content": "回复内容", "status": "success" }`

## 注意事项

- 确保后端服务在 `http://localhost:8080` 运行
- 支持多轮对话，连续提问
- 消息历史仅保存在内存中，刷新页面后会丢失
- 响应内容支持 Markdown 格式和纯文本格式

## 开发指南

1. **添加新功能**：在 `components` 目录中创建新组件，在 `store` 中添加相应状态管理
2. **修改样式**：在 `assets/styles.scss` 中调整样式
3. **API 变更**：修改 `api/chatApi.ts` 中的 API 调用
4. **Markdown 处理**：调整 `utils/markdownRenderer.ts` 中的渲染逻辑

## 构建与部署

1. 执行 `npm run build` 生成生产构建
2. 将 `dist` 目录中的文件部署到 web 服务器
3. 确保服务器配置正确，支持 SPA 应用的路由

## 许可证

MIT