
import React, { useEffect } from 'react';
import { DanmakuMessage } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface DanmakuLayerProps {
  messages: DanmakuMessage[];
  onRemove: (id: string) => void;
}

export const DanmakuLayer: React.FC<DanmakuLayerProps> = ({ messages, onRemove }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ x: '100vw' }}
            animate={{ x: '-150vw' }}
            transition={{ duration: msg.speed, ease: "linear" }}
            onAnimationComplete={() => onRemove(msg.id)}
            style={{ 
              top: `${msg.y}%`, 
              color: msg.color,
              whiteSpace: 'nowrap',
              fontSize: '1.25rem',
              fontWeight: '600',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            className="absolute flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-1 rounded-full shadow-sm"
          >
            {msg.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
