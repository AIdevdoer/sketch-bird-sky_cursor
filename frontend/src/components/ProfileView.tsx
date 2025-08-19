import React from 'react';

const ProfileView: React.FC = () => {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">我的鸟</h2>
        <p className="text-gray-600">这里将显示用户创建的鸟列表</p>
      </div>
    </div>
  );
};

export default ProfileView;
