
import React, { useState } from 'react';
import { Role, GiftType } from '../types';
import { Send, Heart, Gift, Sparkles, GlassWater, Wand2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ControlPanelProps {
  role: Role;
  isLit: boolean;
  onSendDanmaku: (text: string) => void;
  onSendGift: (type: GiftType) => void;
  onBlowCandle: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ 
  role, isLit, onSendDanmaku, onSendGift, onBlowCandle 
}) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendDanmaku(inputText);
      setInputText('');
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-white/80 backdrop-blur-md border-t border-pink-100 flex flex-col gap-4">
      {/* 礼物快捷键 */}
      <div className="flex justify-center gap-4 sm:gap-8">
        {[
          { icon: <Heart className="w-6 h-6" />, type: 'HEART' as GiftType, label: '爱心', color: 'text-red-500' },
          { icon: <Gift className="w-6 h-6" />, type: 'GIFT' as GiftType, label: '礼物', color: 'text-pink-500' },
          { icon: <Sparkles className="w-6 h-6" />, type: 'FIREWORK' as GiftType, label: '烟花', color: 'text-yellow-500' },
          { icon: <GlassWater className="w-6 h-6" />, type: 'CHAMPAGNE' as GiftType, label: '举杯', color: 'text-blue-500' },
        ].map((gift) => (
          <button
            key={gift.type}
            onClick={() => onSendGift(gift.type)}
            className={`flex flex-col items-center gap-1 group transition-transform active:scale-90`}
          >
            <div className={`p-3 rounded-full bg-white shadow-sm border border-gray-100 group-hover:shadow-md group-hover:-translate-y-1 transition-all ${gift.color}`}>
              {gift.icon}
            </div>
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{gift.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        {/* 输入框 */}
        <form onSubmit={handleSubmit} className="flex-1 w-full relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="发送弹幕祝福..."
            className="w-full bg-gray-100/50 border border-transparent focus:border-pink-300 focus:bg-white rounded-full px-6 py-3 outline-none transition-all pr-12 text-gray-700"
          />
          <button 
            type="submit" 
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* 寿星专属操作 */}
        {role === 'STAR' && isLit && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBlowCandle}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold rounded-full shadow-lg shadow-pink-200 flex items-center justify-center gap-2 border-b-4 border-pink-700"
          >
            <Wand2 className="w-5 h-5" />
            许愿吹蜡烛
          </motion.button>
        )}
      </div>
    </div>
  );
};
