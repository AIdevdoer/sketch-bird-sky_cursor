# Design Document

## Overview

简笔画鸟天空系统是一个基于Web的实时互动平台，用户可以绘制简笔画，AI生成对应的卡通鸟，所有鸟在共享的虚拟天空中展现复杂的群体行为。系统采用前后端分离架构，结合AI服务、实时通信和复杂系统算法来实现涌现行为。

## Architecture

### 系统架构图

```mermaid
graph TB
    subgraph "前端层"
        A[绘画界面] --> B[天空场景]
        B --> C[用户管理]
        A --> D[WebSocket客户端]
        B --> D
    end
    
    subgraph "后端服务层"
        E[API网关] --> F[用户服务]
        E --> G[鸟管理服务]
        E --> H[实时同步服务]
        G --> I[AI生成服务]
        H --> J[群体行为引擎]
    end
    
    subgraph "数据层"
        K[用户数据库]
        L[鸟数据库]
        M[画作存储]
        N[实时状态缓存]
    end
    
    subgraph "外部服务"
        O[AI图像生成API]
        P[CDN静态资源]
    end
    
    F --> K
    G --> L
    G --> M
    I --> O
    H --> N
    B --> P
```

### 技术栈选择

**前端技术栈：**
- **框架**: React 18 + TypeScript
- **绘画**: HTML5 Canvas + Fabric.js
- **动画**: Three.js + React Three Fiber (3D天空场景)
- **状态管理**: Zustand
- **实时通信**: Socket.io客户端
- **UI组件**: Tailwind CSS + Headless UI

**后端技术栈：**
- **运行时**: Node.js + Express
- **数据库**: PostgreSQL (用户数据) + Redis (实时状态)
- **实时通信**: Socket.io
- **AI集成**: OpenAI DALL-E API 或 Stable Diffusion
- **文件存储**: AWS S3 或 Cloudinary
- **认证**: JWT + Passport.js

## Components and Interfaces

### 前端组件架构

```typescript
// 核心组件接口
interface DrawingCanvas {
  onSketchComplete: (sketchData: SketchData) => void;
  clearCanvas: () => void;
  undoLastStroke: () => void;
}

interface SkyScene {
  birds: Bird[];
  onBirdClick: (birdId: string) => void;
  onLikeClick: (birdId: string) => void;
}

interface BirdFlockEngine {
  updateBirdPositions: (deltaTime: number) => void;
  addBird: (bird: Bird) => void;
  removeBird: (birdId: string) => void;
  setLeaderBird: (birdId: string) => void;
}
```

### 后端服务接口

```typescript
// API接口定义
interface UserService {
  createUser(userData: UserData): Promise<User>;
  authenticateUser(credentials: Credentials): Promise<AuthToken>;
  getUserBirds(userId: string): Promise<Bird[]>;
}

interface BirdService {
  generateBird(sketchData: SketchData, userId: string): Promise<Bird>;
  likeBird(birdId: string, userId: string): Promise<LikeResult>;
  deleteBird(birdId: string, userId: string): Promise<boolean>;
}

interface FlockService {
  getBirdPositions(): Promise<BirdPosition[]>;
  updateBirdBehavior(birds: Bird[]): Promise<FlockState>;
  calculateEmergentBehavior(flockState: FlockState): Promise<BehaviorUpdate>;
}
```

## Data Models

### 核心数据模型

```typescript
interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  birdCount: number;
  totalLikes: number;
}

interface SketchData {
  id: string;
  strokes: Stroke[];
  boundingBox: BoundingBox;
  timestamp: Date;
}

interface Stroke {
  points: Point[];
  pressure: number[];
  timestamp: Date;
}

interface Bird {
  id: string;
  userId: string;
  imageUrl: string;
  originalSketch: SketchData;
  position: Vector3D;
  velocity: Vector3D;
  likes: number;
  createdAt: Date;
  isLeader: boolean;
  flockGroup?: string;
  behaviorState: BirdBehaviorState;
}

interface BirdBehaviorState {
  mode: 'individual' | 'flocking' | 'following' | 'avoiding';
  target?: Vector3D;
  neighbors: string[];
  influence: number;
}

interface FlockState {
  birds: Map<string, Bird>;
  groups: FlockGroup[];
  leaderBird?: string;
  density: number;
  averagePosition: Vector3D;
}

interface FlockGroup {
  id: string;
  birdIds: string[];
  formation: 'v-shape' | 'spiral' | 'cluster';
  leader: string;
  cohesion: number;
}
```

## 群体行为算法设计

### 涌现行为引擎

系统采用基于Boids算法的增强版本，结合复杂系统理论实现涌现行为：

```typescript
class EmergentFlockEngine {
  // 三大基础规则
  private separation(bird: Bird, neighbors: Bird[]): Vector3D;
  private alignment(bird: Bird, neighbors: Bird[]): Vector3D;
  private cohesion(bird: Bird, neighbors: Bird[]): Vector3D;
  
  // 涌现行为规则
  private leaderFollowing(bird: Bird, leader: Bird): Vector3D;
  private affinityBehavior(bird: Bird, similarBirds: Bird[]): Vector3D;
  private densityAdaptation(bird: Bird, localDensity: number): Vector3D;
  
  // 群体智能
  private formationBehavior(group: FlockGroup): FormationUpdate;
  private cascadeEffect(leaderChange: LeaderChange): BehaviorCascade;
}
```

### 算法参数

- **感知半径**: 150px (鸟能感知到邻居的距离)
- **分离距离**: 50px (避免碰撞的最小距离)
- **最大速度**: 2px/frame
- **群体形成阈值**: 5只鸟
- **亲和度计算**: 基于颜色相似度和创建时间
- **领导者影响范围**: 300px

## Error Handling

### 前端错误处理

```typescript
class ErrorHandler {
  // AI生成失败
  handleAIGenerationError(error: AIError): void;
  
  // 网络连接问题
  handleConnectionError(error: NetworkError): void;
  
  // 绘画数据无效
  handleInvalidSketch(sketch: SketchData): ValidationResult;
  
  // 实时同步失败
  handleSyncError(error: SyncError): void;
}
```

### 后端错误处理策略

1. **AI服务降级**: AI服务不可用时，使用预设的鸟模板
2. **数据一致性**: 使用事务确保数据完整性
3. **实时同步容错**: 连接断开时自动重连和状态恢复
4. **负载保护**: 请求限流和队列管理

## Testing Strategy

### 单元测试

- **绘画组件**: 测试笔画记录和Canvas操作
- **鸟群算法**: 测试各种群体行为规则
- **API服务**: 测试所有后端接口
- **数据模型**: 测试数据验证和转换

### 集成测试

- **AI生成流程**: 从绘画到鸟生成的完整流程
- **实时同步**: 多用户并发操作测试
- **群体行为**: 大量鸟群的性能和行为测试

### 性能测试

- **并发用户**: 支持100+同时在线用户
- **鸟群规模**: 支持500+鸟同时飞行
- **渲染性能**: 保持60FPS的流畅动画
- **AI响应时间**: 生成时间控制在10秒内

### 用户体验测试

- **绘画体验**: 不同设备上的绘画流畅度
- **涌现行为**: 群体行为的自然度和趣味性
- **社交互动**: 点赞和排名系统的用户满意度

## 部署和扩展性

### 部署架构

- **前端**: Vercel 或 Netlify 静态部署
- **后端**: Docker容器 + Kubernetes
- **数据库**: 主从复制的PostgreSQL集群
- **缓存**: Redis集群
- **CDN**: CloudFlare 全球加速

### 扩展性考虑

- **水平扩展**: 无状态的API服务器
- **数据分片**: 按地理位置分片鸟群数据
- **缓存策略**: 多层缓存减少数据库压力
- **异步处理**: AI生成和复杂计算使用消息队列