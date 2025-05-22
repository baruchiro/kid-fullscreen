
import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

interface Position {
  x: number;
  y: number;
}

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  
  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updatePosition);
    
    return () => {
      window.removeEventListener('mousemove', updatePosition);
    };
  }, []);

  return (
    <div 
      className="fixed z-50 pointer-events-none"
      style={{ 
        left: `${position.x}px`, 
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)' 
      }}
    >
      <div className="animate-spin-slow">
        <Star size={72} color="#FBBF24" fill="#FBBF24" strokeWidth={1.5} />
      </div>
    </div>
  );
};

export default CustomCursor;
