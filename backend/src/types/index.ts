// 用户相关类型
export interface User {
  id: string;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
  bird_count: number;
  total_likes: number;
}

export interface UserCreate {
  username: string;
  email: string;
  password: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

// 绘画相关类型
export interface Point {
  x: number;
  y: number;
}

export interface Stroke {
  points: Point[];
  pressure: number[];
  timestamp: Date;
}

export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface SketchData {
  id: string;
  strokes: Stroke[];
  boundingBox: BoundingBox;
  timestamp: Date;
}

// 鸟相关类型
export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface BirdBehaviorState {
  mode: 'individual' | 'flocking' | 'following' | 'avoiding';
  target?: Vector3D;
  neighbors: string[];
  influence: number;
}

export interface Bird {
  id: string;
  user_id: string;
  image_url: string;
  original_sketch: SketchData;
  position: Vector3D;
  velocity: Vector3D;
  likes: number;
  created_at: Date;
  is_leader: boolean;
  flock_group?: string;
  behavior_state: BirdBehaviorState;
}

export interface BirdCreate {
  user_id: string;
  image_url: string;
  original_sketch: SketchData;
  position: Vector3D;
  velocity: Vector3D;
}

// 点赞相关类型
export interface Like {
  id: string;
  user_id: string;
  bird_id: string;
  created_at: Date;
}

// API响应类型
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// JWT载荷类型
export interface JWTPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

// 数据库查询结果类型
export interface DatabaseResult<T> {
  rows: T[];
  rowCount: number;
}

// 中间件类型
export interface AuthenticatedRequest extends Request {
  user?: User;
}

// Socket.io事件类型
export interface SocketEvents {
  'birdPositionsUpdate': (positions: BirdPosition[]) => void;
  'behaviorUpdate': (update: BehaviorUpdate) => void;
  'leaderChange': (change: LeaderChange) => void;
  'birdAdded': (bird: Bird) => void;
  'birdRemoved': (birdId: string) => void;
  'likeBird': (data: { birdId: string }) => void;
  'deleteBird': (data: { birdId: string }) => void;
}

export interface BirdPosition {
  birdId: string;
  position: Vector3D;
  velocity: Vector3D;
  isLeader: boolean;
}

export interface BehaviorUpdate {
  birdId: string;
  behaviorState: BirdBehaviorState;
}

export interface LeaderChange {
  oldLeaderId?: string;
  newLeaderId: string;
}
