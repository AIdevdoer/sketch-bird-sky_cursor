import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky, Cloud } from '@react-three/drei';
import { useFlockStore } from '../stores';
import { Bird } from '../types';
import { useUserStore } from '../stores';

// 简化的3D鸟组件
const Bird3D: React.FC<{ bird: Bird; onBirdClick: (bird: Bird) => void }> = ({ bird, onBirdClick }) => {
  return (
    <mesh
      position={[bird.position.x, bird.position.y, bird.position.z]}
      onClick={() => onBirdClick(bird)}
      className="cursor-pointer"
    >
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color={bird.isLeader ? '#FFD700' : '#87CEEB'} />
    </mesh>
  );
};

// 相机控制器
const CameraController: React.FC = () => {
  return (
    <OrbitControls
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      maxPolarAngle={Math.PI / 2}
      minDistance={10}
      maxDistance={100}
    />
  );
};

// 主天空场景
const SkyScene: React.FC<{ onBirdClick: (bird: Bird) => void }> = ({ onBirdClick }) => {
  const { birds } = useFlockStore();

  return (
    <>
      {/* 天空 */}
      <Sky 
        distance={450000} 
        sunPosition={[0, 1, 0]} 
        inclination={0.5} 
        azimuth={0.25} 
      />
      
      {/* 云朵 */}
      <Cloud
        opacity={0.5}
        speed={0.4}
        width={10}
        depth={1.5}
        segments={20}
        position={[-10, 15, -10]}
      />
      <Cloud
        opacity={0.3}
        speed={0.2}
        width={8}
        depth={2}
        segments={15}
        position={[15, 20, -5]}
      />
      
      {/* 地面 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -10, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#90EE90" />
      </mesh>
      
      {/* 鸟群 */}
      {Array.from(birds.values()).map((bird) => (
        <Bird3D 
          key={bird.id} 
          bird={bird} 
          onBirdClick={onBirdClick}
        />
      ))}
      
      {/* 环境光 */}
      <ambientLight intensity={0.6} />
      
      {/* 方向光 */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
    </>
  );
};

// 鸟详情弹窗
const BirdDetailModal: React.FC<{ 
  bird: Bird | null; 
  onClose: () => void; 
  onLike: (birdId: string) => void;
  isLiked: boolean;
  isAuthenticated: boolean;
}> = ({ bird, onClose, onLike, isLiked, isAuthenticated }) => {
  if (!bird) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-800">鸟的详情</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-center">
            <img 
              src={bird.imageUrl} 
              alt="鸟" 
              className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
            />
          </div>
          
          <div className="text-center space-y-2">
            <p className="text-gray-600">
              创建时间: {new Date(bird.createdAt).toLocaleDateString()}
            </p>
            <p className="text-gray-600">
              点赞数: {bird.likes}
            </p>
            
            {isAuthenticated ? (
              <button
                onClick={() => onLike(bird.id)}
                disabled={isLiked}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  isLiked 
                    ? 'bg-green-500 text-white cursor-not-allowed' 
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {isLiked ? '已点赞' : '点赞'}
              </button>
            ) : (
              <p className="text-sm text-gray-500">
                登录后才能点赞
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SkyView: React.FC = () => {
  const [birds, setBirds] = useState<Bird[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBird, setSelectedBird] = useState<Bird | null>(null);
  const [likedBirds, setLikedBirds] = useState<Set<string>>(new Set());
  const { setBirds: setFlockBirds } = useFlockStore();
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    const loadBirds = async () => {
      try {
        setLoading(true);
        // 这里应该调用API加载鸟数据
        // 为了演示，我们创建一些示例鸟
        const sampleBirds: Bird[] = [
          {
            id: 'bird_1',
            user_id: 'user_1',
            imageUrl: 'https://via.placeholder.com/300x300/87CEEB/000000?text=Bird+1',
            sketchData: { strokes: [], boundingBox: { minX: 0, minY: 0, maxX: 100, maxY: 100, width: 100, height: 100 }, timestamp: Date.now() },
            position: { x: 0, y: 5, z: 0 },
            velocity: { x: 1, y: 0, z: 0 },
            likes: 15,
            isLeader: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: 'bird_2',
            user_id: 'user_2',
            imageUrl: 'https://via.placeholder.com/300x300/98FB98/000000?text=Bird+2',
            sketchData: { strokes: [], boundingBox: { minX: 0, minY: 0, maxX: 100, maxY: 100, width: 100, height: 100 }, timestamp: Date.now() },
            position: { x: -5, y: 3, z: 2 },
            velocity: { x: 0.8, y: 0.2, z: 0.1 },
            likes: 8,
            isLeader: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: 'bird_3',
            user_id: 'user_3',
            imageUrl: 'https://via.placeholder.com/300x300/DDA0DD/000000?text=Bird+3',
            sketchData: { strokes: [], boundingBox: { minX: 0, minY: 0, maxX: 100, maxY: 100, width: 100, height: 100 }, timestamp: Date.now() },
            position: { x: 3, y: 7, z: -1 },
            velocity: { x: 0.6, y: -0.1, z: 0.3 },
            likes: 12,
            isLeader: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ];
        
        setBirds(sampleBirds);
        
        // 初始化鸟群状态
        const birdsMap = new Map();
        sampleBirds.forEach((bird: Bird) => {
          birdsMap.set(bird.id, bird);
        });
        setFlockBirds(birdsMap);
      } catch (error) {
        console.error('加载鸟群失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBirds();
  }, [setFlockBirds]);

  const handleBirdClick = (bird: Bird) => {
    setSelectedBird(bird);
  };

  const handleLike = async (birdId: string) => {
    if (!isAuthenticated) {
      return;
    }

    try {
      // 这里应该调用API点赞
      // const response = await apiService.likeBird(birdId);
      // if (response.success) {
      //   setLikedBirds(prev => new Set(prev).add(birdId));
      // }
      
      // 模拟点赞
      setLikedBirds(prev => new Set(prev).add(birdId));
    } catch (error) {
      console.error('点赞失败:', error);
    }
  };

  const handleCloseModal = () => {
    setSelectedBird(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载天空场景中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative">
      {/* 控制面板 */}
      <div className="absolute top-4 left-4 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-sm">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-gray-800">天空场景</h2>
            <p className="text-sm text-gray-600">鸟群数量: {birds.length}</p>
            <p className="text-sm text-gray-600">点击鸟查看详情</p>
            {!isAuthenticated && (
              <p className="text-sm text-blue-600">登录后可以绘画和点赞</p>
            )}
          </div>
        </div>
      </div>

      {/* 3D场景 */}
      <div className="w-full h-screen">
        <Canvas
          shadows
          camera={{ position: [0, 20, 30], fov: 60 }}
          style={{ background: 'linear-gradient(to bottom, #87CEEB, #E0F6FF)' }}
        >
          <CameraController />
          <SkyScene onBirdClick={handleBirdClick} />
        </Canvas>
      </div>

      {/* 鸟详情弹窗 */}
      <BirdDetailModal
        bird={selectedBird}
        onClose={handleCloseModal}
        onLike={handleLike}
        isLiked={selectedBird ? likedBirds.has(selectedBird.id) : false}
        isAuthenticated={isAuthenticated}
      />
    </div>
  );
};

export default SkyView;
