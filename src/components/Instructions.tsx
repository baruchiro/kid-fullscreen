
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Instructions: React.FC = () => {
  const [showInstructions, setShowInstructions] = useState(true);

  return showInstructions ? (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
      <Card className="max-w-md mx-4 animate-pop bg-white border-4 border-blue-400 rounded-3xl shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-t-2xl">
          <CardTitle className="text-3xl font-bold text-center text-white">Fun Time!</CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-lg">
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="text-2xl mr-2">👆</span>
              <span>Move your mouse around the screen to create sparkles!</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-2">🖱️</span>
              <span>Click anywhere to create colorful circles!</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-2">⌨️</span>
              <span>Press any key on your keyboard to make letters appear!</span>
            </li>
            <li className="flex items-start">
              <span className="text-2xl mr-2">📺</span>
              <span>Use the fullscreen button for the best experience!</span>
            </li>
          </ul>
          <Button 
            className="mt-6 w-full text-xl p-6 bg-green-500 hover:bg-green-600 rounded-xl font-bold transition-transform transform hover:scale-105"
            onClick={() => setShowInstructions(false)}
          >
            Let's Play!
          </Button>
        </CardContent>
      </Card>
    </div>
  ) : null;
};

export default Instructions;
