import React from 'react';
import { useUserStore, useUIStore } from '../stores';

const Navigation: React.FC = () => {
  const { user, logout } = useUserStore();
  const { currentView, setCurrentView } = useUIStore();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('authToken');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-sky-600">简笔画鸟天空</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView('drawing')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                currentView === 'drawing'
                  ? 'bg-sky-100 text-sky-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              绘画
            </button>
            
            <button
              onClick={() => setCurrentView('sky')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                currentView === 'sky'
                  ? 'bg-sky-100 text-sky-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              天空
            </button>
            
            <button
              onClick={() => setCurrentView('profile')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                currentView === 'profile'
                  ? 'bg-sky-100 text-sky-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              我的鸟
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">
              欢迎, {user?.username || '游客'}
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              退出
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
