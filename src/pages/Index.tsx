import React, { useState } from 'react';
import { ChatInterface } from '@/components/ChatInterface';
import { BreathingExercise } from '@/components/BreathingExercise';
import { AffirmationModal } from '@/components/AffirmationModal';
import { EmotionDetection } from '@/components/EmotionDetection';
import { LoadingScreen } from '@/components/LoadingScreen';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showAffirmation, setShowAffirmation] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<string>('neutral');

  const handleEmotionDetected = (emotion: string) => {
    setCurrentEmotion(emotion);
    // Emotion detected and processed
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />

        <main className="flex-1 flex flex-col">
          {/* Top Navigation Bar */}
          <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-black/20 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <SidebarTrigger asChild>
                <Button variant="outline" size="icon" className="hover:bg-white/10 transition-all duration-200">
                  <Menu className="w-4 h-4" />
                </Button>
              </SidebarTrigger>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <h1 className="text-xl font-bold text-white">
                  Aura
                </h1>
              </div>
            </div>

            {/* Privacy Badge - Smaller */}
            <div className="px-3 py-1 rounded-full border border-green-400/30 bg-green-400/10">
              <span className="text-xs text-green-300 font-medium">
                🔒 Private
              </span>
            </div>
          </header>

          <div className="flex-1 p-6">
            <div className="grid lg:grid-cols-4 gap-6 h-full">
              {/* Left Sidebar - Emotion Detection */}
              <div className="lg:col-span-1 space-y-4">
                <EmotionDetection onEmotionDetected={handleEmotionDetected} />

                {/* Current Status - Enhanced */}
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-lg mb-4 text-white">Your Wellbeing</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">Mood:</span>
                      <span className="capitalize text-blue-400 font-medium">{currentEmotion}</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: '75%' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Tips - Enhanced */}
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-lg mb-4 text-white flex items-center gap-2">
                    💡 Quick Tips
                  </h3>
                  <ul className="text-sm text-gray-300 space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">•</span>
                      Try the breathing exercise for instant calm
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">•</span>
                      Use voice input for hands-free support
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">•</span>
                      Share your feelings openly - this is a safe space
                    </li>
                  </ul>
                </div>
              </div>

              {/* Main Chat Interface - Centered */}
              <div className="lg:col-span-3 flex flex-col">
                <div className="flex-1 flex items-center justify-center">
                  <ChatInterface
                    onBreathingExercise={() => setShowBreathing(true)}
                    onAffirmation={() => setShowAffirmation(true)}
                  />
                </div>

                {/* Action Buttons - Below Chat */}
                <div className="flex justify-center gap-4 mt-6">
                  <Button
                    onClick={() => setShowBreathing(true)}
                    className="wellness-button"
                  >
                    Breathing Exercise
                  </Button>
                  <Button
                    onClick={() => setShowAffirmation(true)}
                    className="wellness-button"
                  >
                    Daily Affirmation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <BreathingExercise
        isOpen={showBreathing}
        onClose={() => setShowBreathing(false)}
      />
      
      <AffirmationModal
        isOpen={showAffirmation}
        onClose={() => setShowAffirmation(false)}
      />
    </SidebarProvider>
  );
};

export default Index;
