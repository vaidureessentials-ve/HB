import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const Candle = ({ x, delay, height, isGreen, opacity, scale = 1, zIndex = 1 }) => {
  const color = isGreen ? '#10b981' : '#ef4444'; // Emerald-500 or Red-500
  const bodyHeight = height * 0.6;
  const wickHeight = height;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ 
        opacity: [opacity * 0.5, opacity, opacity * 0.5],
        y: [0, -15, 0]
      }}
      transition={{ 
        duration: 5 + Math.random() * 3,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
      className="absolute flex flex-col items-center pointer-events-none"
      style={{ 
        left: `${x}%`, 
        bottom: '8%',
        zIndex: zIndex,
        scale: scale
      }}
    >
      {/* Wick */}
      <div 
        className="w-[1px] rounded-full" 
        style={{ height: `${wickHeight}px`, backgroundColor: color, opacity: 0.4 }}
      />
      {/* Body */}
      <div 
        className="absolute w-2 lg:w-3 rounded-sm"
        style={{ 
          height: `${bodyHeight}px`, 
          backgroundColor: color,
          top: `${(wickHeight - bodyHeight) / 2}px`,
          boxShadow: `0 0 15px ${color}44`
        }}
      />
    </motion.div>
  );
};

const CandleBackground = () => {
  const candles = useMemo(() => {
    const items = [];
    const count = 45; // Increased density
    
    for (let i = 0; i < count; i++) {
      const x = (i / count) * 100 + (Math.random() * 2 - 1);
      const isGreen = Math.random() > 0.4; // Slightly more green for bullishness
      const height = 60 + Math.random() * 120;
      const delay = Math.random() * 4;
      
      // Add depth by varying opacity and scale
      const isBackground = Math.random() > 0.6;
      const opacity = isBackground ? 0.08 : 0.2;
      const scale = isBackground ? 0.6 : 1.1;
      const zIndex = isBackground ? 1 : 2;
      
      items.push({ x, isGreen, height, delay, opacity, scale, zIndex });
    }
    return items;
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden h-screen select-none">
      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-emerald-500/5 to-transparent pointer-events-none" />
      
      {candles.map((candle, i) => (
        <Candle key={i} {...candle} />
      ))}
    </div>
  );
};

export default CandleBackground;
