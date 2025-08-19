// 用户相关类型
export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  birdCount: number;
  totalLikes: number;
}

export interface AuthToken {
  token: string;
  expiresAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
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

// 群体行为相关类型
export interface FlockGroup {
  id: string;
  birdIds: string[];
  formation: 'v-shape' | 'spiral' | 'cluster';
  leader: string;
  cohesion: number;
}

export interface FlockState {
  birds: Map<string, Bird>;
  groups: FlockGroup[];
  leaderBird?: string;
  density: number;
  averagePosition: Vector3D;
}

// API响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface LikeResult {
  birdId: string;
  newLikeCount: number;
  isLiked: boolean;
}

// 实时通信类型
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

export interface BehaviorCascade {
  affectedBirds: string[];
  behaviorChanges: BehaviorUpdate[];
}
