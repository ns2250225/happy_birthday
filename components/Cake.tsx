
import React from 'react';
import { motion } from 'framer-motion';

interface CakeProps {
  isLit: boolean;
  color?: string;
}

export const Cake: React.FC<CakeProps> = ({ isLit, color = "#fbbf24" }) => {
  return (
    <div className="relative group cursor-default flex flex-col items-center">
      {/* 整体容器，方便定位蜡烛和蛋糕 */}
      <div className="relative">
        
        {/* 蜡烛火焰 - 向下移动 50px (从 -38px 变更为 12px) */}
        {isLit && (
          <motion.div 
            className="absolute top-[12px] left-1/2 -translate-x-1/2 w-3 h-5 bg-orange-400 rounded-full blur-[1px] z-30"
            animate={{
              scale: [1, 1.1, 0.9, 1.05],
              rotate: [-2, 2, -1, 3],
              opacity: [0.9, 1, 0.85]
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
            style={{
              boxShadow: '0 0 15px 4px rgba(251, 146, 60, 0.5)',
              transformOrigin: 'bottom center'
            }}
          />
        )}

        {/* 熄灭后的烟雾 - 向下移动 50px (从 -40px 变更为 10px) */}
        {!isLit && (
          <motion.div 
            className="absolute top-[10px] left-1/2 -translate-x-1/2 w-1 h-6 bg-gray-400/40 rounded-full blur-md z-30"
            animate={{ y: -30, opacity: 0, x: [-2, 2, -1] }}
            transition={{ duration: 2 }}
          />
        )}

        {/* 蜡烛实体 - 向下移动 50px (从 -25px 变更为 25px) */}
        <div className="absolute top-[25px] left-1/2 -translate-x-1/2 w-2 h-12 bg-gradient-to-t from-pink-400 via-pink-200 to-white rounded-t-sm shadow-sm z-20" />

        {/* 蛋糕主体 SVG */}
        <svg width="240" height="200" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-10 relative">
          {/* 底座投影 */}
          <ellipse cx="120" cy="175" rx="100" ry="15" fill="black" fillOpacity="0.05" />
          
          {/* 下层蛋糕 */}
          <path d="M30 130V165C30 180 120 195 210 165V130C120 160 30 145 30 130Z" fill="#FDE68A" />
          
          {/* 上层蛋糕 */}
          <motion.path 
            initial={{ y: 2 }}
            animate={{ y: 0 }}
            transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
            d="M30 100C30 80 120 65 210 100V135C210 150 120 165 30 135V100Z" 
            fill="#FFFBF0" 
            stroke="#F3F4F6" 
            strokeWidth="0.5"
          />

          {/* 奶油装饰 (滴落效果) */}
          <path d="M30 105C30 105 50 125 70 110C90 95 110 130 140 115C170 100 190 125 210 110" stroke="#FCE7F3" strokeWidth="10" strokeLinecap="round" fill="none" />
          
          {/* 水果装饰 */}
          <circle cx="60" cy="95" r="7" fill="#F87171" />
          <circle cx="120" cy="85" r="7" fill="#F87171" />
          <circle cx="180" cy="95" r="7" fill="#F87171" />
          
          {/* 顶部盘面微调 */}
          <ellipse cx="120" cy="88" rx="85" ry="22" fill="transparent" stroke="#F9FAFB" strokeWidth="0.5" />
        </svg>
      </div>

      {/* 桌子阴影 */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-64 h-8 bg-black/5 rounded-[100%] blur-2xl -z-10" />
    </div>
  );
};
