
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Cake } from './components/Cake';
import { DanmakuLayer } from './components/DanmakuLayer';
import { GiftOverlay } from './components/GiftOverlay';
import { ControlPanel } from './components/ControlPanel';
import { Role, AppState, DanmakuMessage, GiftType, GiftEvent } from './types';
import { Heart, Gift, Sparkles, User, Crown, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [role, setRole] = useState<Role | null>(null);
  const [isCandleLit, setIsCandleLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [messages, setMessages] = useState<DanmakuMessage[]>([]);
  const [activeGifts, setActiveGifts] = useState<GiftEvent[]>([]);
  const [onlineCount, setOnlineCount] = useState(1);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = import.meta.env.DEV 
      ? 'ws://localhost:8080/ws' 
      : `${protocol}//${window.location.host}/ws`;
      
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log('Connected to WebSocket server');
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'ONLINE_COUNT') {
          setOnlineCount(data.count);
        } else if (data.type === 'DANMAKU') {
          setMessages((prev) => [...prev, data.message]);
        } else if (data.type === 'GIFT') {
          setActiveGifts((prev) => [...prev, data.gift]);
          setTimeout(() => {
            setActiveGifts((prev) => prev.filter(g => g.id !== data.gift.id));
          }, 4000);
        }
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    ws.current = socket;

    return () => {
      socket.close();
    };
  }, []);

  // 模拟来自“其他用户”的消息 - 已移除


  const sendDanmaku = (text: string) => {
    const newMessage: DanmakuMessage = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      y: 10 + Math.random() * 60, // 10% to 70% 范围
      speed: 15 + Math.random() * 10,
    };
    
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type: 'DANMAKU', message: newMessage }));
    } else {
      // Fallback for when server is not running
      setMessages((prev) => [...prev, newMessage]);
    }
  };

  const sendGift = (type: GiftType) => {
    const newGift: GiftEvent = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      sender: role === 'STAR' ? '寿星' : '亲友',
    };

    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type: 'GIFT', gift: newGift }));
    } else {
      setActiveGifts((prev) => [...prev, newGift]);
      // 动画结束后清除礼物
      setTimeout(() => {
        setActiveGifts((prev) => prev.filter(g => g.id !== newGift.id));
      }, 4000);
    }
  };

  const handleBlowCandle = () => {
    if (role === 'STAR') {
      setIsCandleLit(false);
      setWishMade(true);
      sendGift('FIREWORK');
      sendDanmaku("愿望达成！✨");
    }
  };

  const handleStarLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'happy') {
      setRole('STAR');
      setShowPasswordModal(false);
      setPasswordInput('');
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4">
        <AnimatePresence>
          {showPasswordModal && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowPasswordModal(false)}
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl"
                onClick={e => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">请输入寿星暗号</h3>
                <form onSubmit={handleStarLogin} className="flex flex-col gap-4">
                  <div className="relative">
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        setPasswordError(false);
                      }}
                      placeholder="输入密码"
                      className={`w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 transition-all ${
                        passwordError 
                          ? 'border-red-300 focus:ring-red-200 bg-red-50' 
                          : 'border-gray-200 focus:border-pink-500 focus:ring-pink-200'
                      }`}
                      autoFocus
                    />
                    {passwordError && (
                      <span className="absolute -bottom-5 left-0 text-xs text-red-500">密码错误，请重试</span>
                    )}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setShowPasswordModal(false)}
                      className="flex-1 py-2 px-4 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 px-4 bg-pink-500 text-white rounded-xl hover:bg-pink-600 transition-colors shadow-sm font-medium"
                    >
                      确认
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-pink-100 p-4 rounded-full">
              <Cake color="#ec4899" isLit={true} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">生日派对互动平台</h1>
          <p className="text-gray-600 mb-8 text-sm">欢迎来到云端派对！请选择你的角色加入庆祝。</p>
          
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setShowPasswordModal(true)}
              className="flex flex-col items-center p-6 border-2 border-pink-200 rounded-2xl hover:border-pink-500 hover:bg-pink-50 transition-all group"
            >
              <Crown className="w-10 h-10 text-pink-500 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-gray-800">我是寿星</span>
              <span className="text-xs text-gray-500">今天我过生日</span>
            </button>
            <button 
              onClick={() => setRole('GUEST')}
              className="flex flex-col items-center p-6 border-2 border-blue-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <User className="w-10 h-10 text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-gray-800">我是访客</span>
              <span className="text-xs text-gray-500">我来送祝福</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-orange-50 to-pink-50">
      {/* 顶部页眉 */}
      <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex flex-col">
          <h1 className="text-2xl font-handwriting text-pink-600 drop-shadow-sm">生日快乐！</h1>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>{onlineCount} 位亲友正在线</span>
          </div>
        </div>
        <button 
          onClick={() => setRole(null)}
          className="p-2 bg-white/50 backdrop-blur rounded-full hover:bg-white transition-colors"
        >
          <Info className="w-5 h-5 text-gray-600" />
        </button>
      </header>

      {/* 主要交互区域 */}
      <main className="h-full w-full flex flex-col items-center justify-center relative">
        <DanmakuLayer messages={messages} onRemove={(id) => setMessages(m => m.filter(x => x.id !== id))} />
        <GiftOverlay gifts={activeGifts} />
        
        <div className="relative z-10">
          <Cake isLit={isCandleLit} />
          {wishMade && !isCandleLit && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -top-32 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-xl text-center w-64 border-t-4 border-pink-500"
            >
              <p className="text-pink-600 font-bold text-lg mb-1 italic">感谢大家的陪伴！</p>
              <p className="text-gray-600 text-sm">“愿所有的美好都如约而至，岁岁年年，万事胜意。”</p>
            </motion.div>
          )}
        </div>
      </main>

      {/* 底部操作栏 */}
      <div className="absolute bottom-0 left-0 w-full z-50">
        <ControlPanel 
          role={role} 
          isLit={isCandleLit}
          onSendDanmaku={sendDanmaku}
          onSendGift={sendGift}
          onBlowCandle={handleBlowCandle}
        />
      </div>
    </div>
  );
};

export default App;
