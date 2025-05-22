
import React, { useState, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";

const FullscreenButton: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
        toast("Now in fullscreen mode!", {
          description: "Press ESC to exit fullscreen",
          duration: 3000,
        });
      }).catch(err => {
        toast("Couldn't enter fullscreen mode", {
          description: err.message,
          duration: 3000,
        });
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
        });
      }
    }
  }, []);

  const handleEscKey = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape' && document.fullscreenElement) {
      setIsFullscreen(false);
    }
  }, []);

  React.useEffect(() => {
    document.addEventListener('keydown', handleEscKey);
    document.addEventListener('fullscreenchange', () => {
      setIsFullscreen(!!document.fullscreenElement);
    });
    
    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.removeEventListener('fullscreenchange', () => {});
    };
  }, [handleEscKey]);

  return (
    <Button 
      className="fixed bottom-4 right-4 z-50 rounded-full p-6 text-lg font-bold bg-purple-500 hover:bg-purple-600 text-white shadow-lg"
      onClick={toggleFullscreen}
    >
      {isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
    </Button>
  );
};

export default FullscreenButton;
