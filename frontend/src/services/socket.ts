import { io, Socket } from 'socket.io-client';
import { BirdPosition, BehaviorUpdate, LeaderChange } from '../types';

class SocketService {
  private socket: Socket | null = null;
  private isConnected = false;

  connect(token: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.socket = io('/', {
        auth: { token },
        transports: ['websocket', 'polling'],
      });

      this.socket.on('connect', () => {
        this.isConnected = true;
        console.log('WebSocket连接成功');
        resolve();
      });

      this.socket.on('connect_error', (error) => {
        console.error('WebSocket连接失败:', error);
        reject(error);
      });

      this.socket.on('disconnect', () => {
        this.isConnected = false;
        console.log('WebSocket连接断开');
      });
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // 监听鸟位置更新
  onBirdPositionsUpdate(callback: (positions: BirdPosition[]) => void): void {
    if (this.socket) {
      this.socket.on('birdPositionsUpdate', callback);
    }
  }

  // 监听行为更新
  onBehaviorUpdate(callback: (update: BehaviorUpdate) => void): void {
    if (this.socket) {
      this.socket.on('behaviorUpdate', callback);
    }
  }

  // 监听领头鸟变化
  onLeaderChange(callback: (change: LeaderChange) => void): void {
    if (this.socket) {
      this.socket.on('leaderChange', callback);
    }
  }

  // 监听新鸟加入
  onBirdAdded(callback: (bird: any) => void): void {
    if (this.socket) {
      this.socket.on('birdAdded', callback);
    }
  }

  // 监听鸟被删除
  onBirdRemoved(callback: (birdId: string) => void): void {
    if (this.socket) {
      this.socket.on('birdRemoved', callback);
    }
  }

  // 发送点赞事件
  sendLike(birdId: string): void {
    if (this.socket && this.isConnected) {
      this.socket.emit('likeBird', { birdId });
    }
  }

  // 发送鸟删除事件
  sendBirdDelete(birdId: string): void {
    if (this.socket && this.isConnected) {
      this.socket.emit('deleteBird', { birdId });
    }
  }

  // 获取连接状态
  getConnectionStatus(): boolean {
    return this.isConnected;
  }
}

export const socketService = new SocketService();
