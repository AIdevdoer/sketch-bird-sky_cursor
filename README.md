# 简笔画鸟天空系统

一个互动式网站，用户可以在上面画简笔画，AI会根据用户的画作生成独特的卡通鸟。所有生成的鸟会在一个公共天空中飞行，用户可以互相点赞，获得最多点赞的鸟会成为"领头鸟"，其他鸟会为它让路。

## 功能特性

- 🎨 **简笔画绘画**: 使用HTML5 Canvas进行绘画
- 🤖 **AI生成**: 基于简笔画生成独特的卡通鸟
- 🌤️ **3D天空场景**: 使用Three.js创建沉浸式天空环境
- 🐦 **群体行为**: 实现Boids算法的鸟群飞行
- 👑 **领头鸟机制**: 点赞最多的鸟成为领头鸟
- ❤️ **社交互动**: 用户可以为鸟点赞
- 🔄 **实时同步**: WebSocket实时更新鸟群状态
- 🎯 **涌现行为**: 复杂的群体智能和自发行为

## 技术栈

### 前端
- React 18 + TypeScript
- Three.js + React Three Fiber (3D渲染)
- HTML5 Canvas (绘画)
- Zustand (状态管理)
- Socket.io (实时通信)
- Tailwind CSS (样式)

### 后端
- Node.js + Express
- TypeScript
- PostgreSQL (数据库)
- Redis (缓存)
- Socket.io (实时通信)
- JWT (认证)
- bcrypt (密码加密)

## 快速开始

### 环境要求
- Node.js 18+
- PostgreSQL 14+
- Redis 6+

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd sketch-bird-sky_cursor
```

2. **安装依赖**
```bash
# 安装前端依赖
cd frontend
npm install

# 安装后端依赖
cd ../backend
npm install
```

3. **配置环境变量**
```bash
# 复制环境变量示例文件
cp backend/env.example backend/.env

# 编辑环境变量
# 配置数据库连接、JWT密钥等
```

4. **设置数据库**
```bash
# 创建PostgreSQL数据库
createdb sketch_bird_sky

# 运行数据库初始化脚本
psql -d sketch_bird_sky -f backend/src/database/init.sql
```

5. **启动服务**
```bash
# 启动后端服务
cd backend
npm run dev

# 启动前端服务 (新终端)
cd frontend
npm run dev
```

6. **访问应用**
- 前端: http://localhost:3000
- 后端API: http://localhost:5000

## 项目结构

```
sketch-bird-sky_cursor/
├── frontend/                 # 前端应用
│   ├── src/
│   │   ├── components/      # React组件
│   │   ├── services/        # API和Socket服务
│   │   ├── stores/          # Zustand状态管理
│   │   ├── types/           # TypeScript类型定义
│   │   └── App.tsx          # 主应用组件
│   ├── package.json
│   └── vite.config.ts
├── backend/                  # 后端服务
│   ├── src/
│   │   ├── config/          # 配置文件
│   │   ├── database/        # 数据库脚本
│   │   ├── middleware/      # 中间件
│   │   ├── routes/          # API路由
│   │   ├── types/           # TypeScript类型定义
│   │   └── index.ts         # 服务器入口
│   ├── package.json
│   └── tsconfig.json
├── design.md                # 设计文档
├── requirements.md          # 需求文档
├── tasks.md                 # 任务列表
└── README.md               # 项目说明
```

## 开发进度

### 已完成 ✅
- [x] 1. 建立项目基础架构和核心接口
- [x] 2. 实现用户认证和基础API服务
- [x] 3. 开发绘画界面和Canvas功能
- [x] 4. 集成AI图像生成服务
- [x] 5. 构建鸟数据模型和管理系统
- [x] 6. 开发基础的3D天空场景

### 进行中 🚧
- [ ] 7. 实现点赞系统和用户交互

### 待完成 📋
- [ ] 8. 开发群体行为算法核心
- [ ] 9. 实现领头鸟机制和排名系统
- [ ] 10. 开发涌现行为和群体智能
- [ ] 11. 建立实时同步系统
- [ ] 12. 实现动态平衡和自适应系统
- [ ] 13. 开发用户管理界面
- [ ] 14. 实现内容审核和安全机制
- [ ] 15. 性能优化和渲染增强
- [ ] 16. 完善错误处理和用户体验
- [ ] 17. 集成测试和端到端验证
- [ ] 18. 部署配置和生产环境准备

## API文档

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息

### 鸟相关
- `POST /api/birds/generate` - 生成新鸟
- `GET /api/birds/user` - 获取用户的鸟
- `GET /api/birds` - 获取所有鸟
- `POST /api/birds/:id/like` - 点赞鸟
- `DELETE /api/birds/:id` - 删除鸟

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 ISC 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件
