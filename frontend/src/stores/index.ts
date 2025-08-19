import { create } from 'zustand';
import { User, Bird } from '../types';

interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  currentView: 'drawing' | 'sky' | 'profile';
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  setCurrentView: (view: 'drawing' | 'sky' | 'profile') => void;
  logout: () => void;
}

interface DrawingStore {
  currentSketch: any;
  isDrawing: boolean;
  strokes: any[];
  setCurrentSketch: (sketch: any) => void;
  setIsDrawing: (drawing: boolean) => void;
  setStrokes: (strokes: any[]) => void;
  clearSketch: () => void;
}

interface FlockStore {
  birds: Map<string, Bird>;
  setBirds: (birds: Map<string, Bird>) => void;
  addBird: (bird: Bird) => void;
  removeBird: (birdId: string) => void;
  updateBird: (birdId: string, updates: Partial<Bird>) => void;
}

interface UIStore {
  loading: boolean;
  error: string | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isAuthenticated: false,
  currentView: 'sky', // 默认显示天空场景
  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setCurrentView: (currentView) => set({ currentView }),
  logout: () => {
    localStorage.removeItem('authToken');
    set({ user: null, isAuthenticated: false, currentView: 'sky' });
  },
}));

export const useDrawingStore = create<DrawingStore>((set) => ({
  currentSketch: null,
  isDrawing: false,
  strokes: [],
  setCurrentSketch: (currentSketch) => set({ currentSketch }),
  setIsDrawing: (isDrawing) => set({ isDrawing }),
  setStrokes: (strokes) => set({ strokes }),
  clearSketch: () => set({ strokes: [], currentSketch: null }),
}));

export const useFlockStore = create<FlockStore>((set) => ({
  birds: new Map(),
  setBirds: (birds) => set({ birds }),
  addBird: (bird) => set((state) => {
    const newBirds = new Map(state.birds);
    newBirds.set(bird.id, bird);
    return { birds: newBirds };
  }),
  removeBird: (birdId) => set((state) => {
    const newBirds = new Map(state.birds);
    newBirds.delete(birdId);
    return { birds: newBirds };
  }),
  updateBird: (birdId, updates) => set((state) => {
    const newBirds = new Map(state.birds);
    const bird = newBirds.get(birdId);
    if (bird) {
      newBirds.set(birdId, { ...bird, ...updates });
    }
    return { birds: newBirds };
  }),
}));

export const useUIStore = create<UIStore>((set) => ({
  loading: false,
  error: null,
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
