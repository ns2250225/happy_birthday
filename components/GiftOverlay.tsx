
import React from 'react';
import { GiftEvent, GiftType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift, Sparkles, GlassWater } from 'lucide-react';

interface GiftOverlayProps {
  gifts: GiftEvent[];
}

const GiftParticle: React.FC<{ type: GiftType }> = ({ type }) => {
  const particles = Array.from({ length: 12 });
  
  const getIcon = () => {
    switch(type) {
      case 'HEART': return <Heart className="text-red-500 fill-red-500" />;
      case 'GIFT': return <Gift className="text-pink-500" />;
      case 'FIREWORK': return <Sparkles className="text-yellow-500" />;
      case 'CHAMPAGNE': return <GlassWater className="text-blue-500" />;
    }
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 1 }}
        exit={{ opacity: 0 }}
        className="z-20 p-8 bg-white/20 backdrop-blur rounded-full"
      >
        <div className="scale-[3]">{getIcon()}</div>
      </motion.div>

      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ 
            x: (Math.random() - 0.5) * 800, 
            y: (Math.random() - 0.5) * 800,
            opacity: 0,
            scale: 0.5,
            rotate: Math.random() * 360
          }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute z-10"
        >
          {getIcon()}
        </motion.div>
      ))}
    </div>
  );
};

export const GiftOverlay: React.FC<GiftOverlayProps> = ({ gifts }) => {
  const getGiftName = (type: GiftType) => {
    switch(type) {
      case 'HEART': return '一颗爱心';
      case 'GIFT': return '一个礼物';
      case 'FIREWORK': return '一场烟花';
      case 'CHAMPAGNE': return '一杯香槟';
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {gifts.map((gift) => (
          <GiftParticle key={gift.id} type={gift.type} />
        ))}
      </AnimatePresence>

      {/* 左侧通知墙 */}
      <div className="absolute top-24 left-6 flex flex-col gap-2 max-w-[200px]">
        <AnimatePresence>
          {gifts.map((gift) => (
            <motion.div
              key={`notif-${gift.id}`}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              className="bg-black/60 backdrop-blur text-white text-xs px-3 py-2 rounded-lg flex items-center gap-2"
            >
              <span className="font-bold text-pink-400">{gift.sender}</span>
              <span>送出了 {getGiftName(gift.type)}！</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
