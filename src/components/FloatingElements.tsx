
import React from 'react';
import { Star, Sparkles, Heart, Cloud, Gift, Rocket, Music, Sun, Moon } from 'lucide-react';

interface FloatingElementsProps {
  count?: number;
}

const FloatingElements: React.FC<FloatingElementsProps> = ({ count = 15 }) => {
  const elements = [
    { icon: Star, color: '#EC4899', size: 48 },
    { icon: Sparkles, color: '#A855F7', size: 36 },
    { icon: Heart, color: '#EF4444', size: 40 },
    { icon: Cloud, color: '#22C55E', size: 42 },
    { icon: Gift, color: '#3B82F6', size: 44 },
    { icon: Rocket, color: '#F97316', size: 46 },
    { icon: Music, color: '#F59E0B', size: 38 },
    { icon: Sun, color: '#FBBF24', size: 50 },
    { icon: Moon, color: '#8B5CF6', size: 40 }
  ];

  const randomElements = Array.from({ length: count }, (_, index) => {
    const element = elements[Math.floor(Math.random() * elements.length)];
    const top = `${Math.random() * 100}%`;
    const left = `${Math.random() * 100}%`;
    const delay = `${Math.random() * 5}s`;
    const duration = `${5 + Math.random() * 10}s`;
    const size = element.size * (0.7 + Math.random() * 0.6);
    
    return (
      <div 
        key={index}
        className="absolute animate-float"
        style={{ 
          top, 
          left, 
          animationDelay: delay,
          animationDuration: duration,
          opacity: 0.5 + Math.random() * 0.5
        }}
      >
        {React.createElement(element.icon, { color: element.color, size, fill: element.color, strokeWidth: 1 })}
      </div>
    );
  });

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {randomElements}
    </div>
  );
};

export default FloatingElements;
