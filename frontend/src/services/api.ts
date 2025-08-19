import { 
  User, 
  AuthToken, 
  LoginCredentials, 
  RegisterData, 
  SketchData, 
  Bird, 
  ApiResponse, 
  LikeResult 
} from '../types';

const API_BASE_URL = '/api';

class ApiService {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = localStorage.getItem('authToken');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || '请求失败');
      }
      
      return data;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '网络错误',
      };
    }
  }

  // 用户认证相关
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthToken>> {
    return this.request<AuthToken>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData: RegisterData): Promise<ApiResponse<User>> {
    return this.request<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.request<User>('/auth/me');
  }

  // 鸟相关API
  async generateBird(sketchData: SketchData): Promise<ApiResponse<Bird>> {
    return this.request<Bird>('/birds/generate', {
      method: 'POST',
      body: JSON.stringify(sketchData),
    });
  }

  async getUserBirds(): Promise<ApiResponse<Bird[]>> {
    return this.request<Bird[]>('/birds/user');
  }

  async likeBird(birdId: string): Promise<ApiResponse<LikeResult>> {
    return this.request<LikeResult>(`/birds/${birdId}/like`, {
      method: 'POST',
    });
  }

  async deleteBird(birdId: string): Promise<ApiResponse<boolean>> {
    return this.request<boolean>(`/birds/${birdId}`, {
      method: 'DELETE',
    });
  }

  async getAllBirds(): Promise<ApiResponse<Bird[]>> {
    return this.request<Bird[]>('/birds');
  }
}

export const apiService = new ApiService();
