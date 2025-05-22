
import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';

interface DynamicElement {
  id: number;
  x: number;
  y: number;
  type: string;
  size: number;
  color: string;
  character?: string;
}

const InteractiveArea: React.FC = () => {
  const [elements, setElements] = useState<DynamicElement[]>([]);
  const [lastId, setLastId] = useState(0);
  
  // Colors for elements
  const colors = ['#3B82F6', '#EF4444', '#FBBF24', '#22C55E', '#A855F7', '#EC4899', '#F97316'];
  
  // Add element on mouse movement or click
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (Math.random() > 0.95) { // Only add occasionally on move
      const newId = lastId + 1;
      setLastId(newId);
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      setElements(prev => [
        ...prev, 
        {
          id: newId,
          x: e.clientX,
          y: e.clientY,
          type: 'sparkle',
          size: 20 + Math.random() * 20,
          color
        }
      ]);
      
      // Remove after animation
      setTimeout(() => {
        setElements(prev => prev.filter(element => element.id !== newId));
      }, 2000);
    }
  }, [lastId, colors]);

  // Add element on click
  const handleMouseClick = useCallback((e: MouseEvent) => {
    const newId = lastId + 1;
    setLastId(newId);
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    setElements(prev => [
      ...prev, 
      {
        id: newId,
        x: e.clientX,
        y: e.clientY,
        type: 'click',
        size: 50 + Math.random() * 30,
        color
      }
    ]);
    
    // Remove after animation
    setTimeout(() => {
      setElements(prev => prev.filter(element => element.id !== newId));
    }, 2000);
  }, [lastId, colors]);

  // Handle keyboard press
  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    const newId = lastId + 1;
    setLastId(newId);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const x = 100 + Math.random() * (window.innerWidth - 200);
    const y = 100 + Math.random() * (window.innerHeight - 200);
    
    setElements(prev => [
      ...prev, 
      {
        id: newId,
        x,
        y,
        type: 'key',
        size: 80 + Math.random() * 40,
        color,
        character: e.key
      }
    ]);
    
    // Remove after animation
    setTimeout(() => {
      setElements(prev => prev.filter(element => element.id !== newId));
    }, 2000);
  }, [lastId, colors]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleMouseClick);
    window.addEventListener('keydown', handleKeyPress);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleMouseClick);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleMouseMove, handleMouseClick, handleKeyPress]);

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      {elements.map((element) => {
        if (element.type === 'sparkle') {
          return (
            <div
              key={element.id}
              className="absolute animate-pop"
              style={{
                left: `${element.x}px`,
                top: `${element.y}px`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <Sparkles 
                size={element.size} 
                color={element.color} 
                fill={element.color} 
                strokeWidth={1}
              />
            </div>
          );
        } else if (element.type === 'click') {
          return (
            <div
              key={element.id}
              className="absolute rounded-full animate-pop"
              style={{
                left: `${element.x}px`,
                top: `${element.y}px`,
                width: `${element.size}px`,
                height: `${element.size}px`,
                backgroundColor: element.color,
                opacity: 0.6,
                transform: 'translate(-50%, -50%)'
              }}
            />
          );
        } else if (element.type === 'key') {
          return (
            <div
              key={element.id}
              className="absolute flex items-center justify-center animate-pop animate-wiggle"
              style={{
                left: `${element.x}px`,
                top: `${element.y}px`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div 
                className="rounded-2xl flex items-center justify-center font-bold"
                style={{
                  width: `${element.size}px`,
                  height: `${element.size}px`,
                  backgroundColor: element.color,
                  color: '#FFFFFF',
                  fontSize: `${element.size * 0.5}px`
                }}
              >
                {element.character}
              </div>
            </div>
          );
        }
        
        return null;
      })}
    </div>
  );
};

export default InteractiveArea;
