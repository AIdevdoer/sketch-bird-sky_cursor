import React, { useEffect } from 'react';
import { useUserStore } from './stores';
import { apiService } from './services/api';
import { socketService } from './services/socket';
import DrawingView from './components/DrawingView';
import SkyView from './components/SkyView';
import ProfileView from './components/ProfileView';
import Navigation from './components/Navigation';
import LoginModal from './components/LoginModal';

function App() {
  const { user, isAuthenticated, setUser, setAuthenticated } = useUserStore();

  useEffect(() => {
    // 检查本地存储的认证token
    const token = localStorage.getItem('authToken');
    if (token) {
      apiService.getCurrentUser().then((response) => {
        if (response.success && response.data) {
          setUser(response.data);
          setAuthenticated(true);
          // 连接WebSocket
          socketService.connect(token);
        } else {
          localStorage.removeItem('authToken');
        }
      });
    }
  }, [setUser, setAuthenticated]);

  useEffect(() => {
    // 清理函数
    return () => {
      socketService.disconnect();
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-sky-100 to-sky-300">
      <Navigation />
      <main className="flex-1 overflow-hidden">
        <AppContent />
      </main>
    </div>
  );
}

function AppContent() {
  const { currentView, isAuthenticated } = useUserStore();

  // 根据认证状态和当前视图决定显示什么
  if (!isAuthenticated) {
    // 未登录用户只能看到天空场景
    return <SkyView />;
  }

  switch (currentView) {
    case 'drawing':
      return <DrawingView />;
    case 'sky':
      return <SkyView />;
    case 'profile':
      return <ProfileView />;
    default:
      return <SkyView />;
  }
}

export default App;
