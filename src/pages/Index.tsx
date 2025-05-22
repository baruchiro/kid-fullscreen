
import React from 'react';
import CustomCursor from '@/components/CustomCursor';
import FloatingElements from '@/components/FloatingElements';
import InteractiveArea from '@/components/InteractiveArea';
import FullscreenButton from '@/components/FullscreenButton';
import Instructions from '@/components/Instructions';

const Index = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100">
      {/* Background floating elements */}
      <FloatingElements count={20} />
      
      {/* Interactive area that responds to mouse movements and key presses */}
      <InteractiveArea />
      
      {/* Custom cursor */}
      <CustomCursor />
      
      {/* Fullscreen button */}
      <FullscreenButton />
      
      {/* Instructions card */}
      <Instructions />
    </div>
  );
};

export default Index;
