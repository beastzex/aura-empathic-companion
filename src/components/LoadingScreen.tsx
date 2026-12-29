import React, { useState, useEffect } from 'react';
import { Brain } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [loadingText, setLoadingText] = useState('Initializing Aura...');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const texts = [
      'Initializing Aura...',
      'Preparing your safe space...',
      'Loading wellness tools...',
      'Almost ready to listen...',
      'Welcome to your journey...'
    ];

    let textIndex = 0;
    let progressValue = 0;

    const progressInterval = setInterval(() => {
      progressValue += Math.random() * 15 + 5;
      if (progressValue >= 100) {
        progressValue = 100;
        setProgress(progressValue);
        clearInterval(progressInterval);
        setTimeout(() => {
          onComplete();
        }, 500);
        return;
      }
      setProgress(progressValue);
    }, 400);

    const textInterval = setInterval(() => {
      if (textIndex < texts.length - 1) {
        textIndex++;
        setLoadingText(texts[textIndex]);
      }
    }, 600);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center min-h-screen">
      <div className="text-center max-w-md mx-auto px-6">
        {/* Aura Logo with Glow */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/25">
          <Brain className="w-8 h-8 text-white" />
        </div>

        {/* Brand Name */}
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
          Aura
        </h1>
        
        <p className="text-muted-foreground mb-8 text-lg">
          Your Confidential AI Companion
        </p>

        {/* Loading Bar */}
        <div className="w-full bg-muted rounded-full h-2 mb-6">
          <div 
            className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading Text */}
        <p className="text-muted-foreground text-sm mb-4">
          {loadingText}
        </p>

        {/* Progress Percentage */}
        <div className="mb-8">
          <span className="text-2xl font-bold text-primary">
            {Math.round(progress)}%
          </span>
        </div>

        {/* Breathing Animation Hint */}
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-blue-400 animate-pulse mb-2"></div>
          <p className="text-xs text-muted-foreground">
            Take a deep breath while we prepare...
          </p>
        </div>
      </div>
    </div>
  );
};