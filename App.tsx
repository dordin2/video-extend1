import React, { useState } from 'react';
import { AppState, GenerationConfig, MeditationSession } from './types';
import MeditationCreator from './components/MeditationCreator';
import MeditationPlayer from './components/MeditationPlayer';
import ChatWidget from './components/ChatWidget';
import { generateMeditationScript, generateMeditationImage, generateMeditationAudio } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    view: 'home',
    activeSession: null,
    history: [],
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (config: GenerationConfig) => {
    setIsGenerating(true);
    try {
      // 1. Generate Script
      const script = await generateMeditationScript(config.topic, config.mood, config.duration);
      
      // 2. Start Image and Audio generation in parallel for speed
      const [imageUrl, audioUrl] = await Promise.all([
        generateMeditationImage(config.topic, config.mood, config.resolution),
        generateMeditationAudio(script)
      ]);

      const newSession: MeditationSession = {
        id: Date.now().toString(),
        topic: config.topic,
        duration: config.duration,
        script,
        imageUrl,
        audioUrl,
        createdAt: Date.now(),
      };

      setAppState(prev => ({
        ...prev,
        activeSession: newSession,
        view: 'player',
        history: [newSession, ...prev.history],
      }));

    } catch (error) {
      console.error("Failed to generate session", error);
      alert("Something went wrong while creating your meditation. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExitPlayer = () => {
    setAppState(prev => ({ ...prev, view: 'home', activeSession: null }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-black text-white relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]" />
      </div>

      <main className="relative z-10 min-h-screen flex flex-col">
        {/* Navbar */}
        {appState.view === 'home' && (
          <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
              <span className="text-indigo-400">Serenity</span>AI
            </div>
            {/* Simple history link could go here */}
          </nav>
        )}

        {/* View Router */}
        {appState.view === 'home' && (
           <div className="flex-1 flex items-center justify-center">
             <MeditationCreator onGenerate={handleGenerate} isGenerating={isGenerating} />
           </div>
        )}

        {appState.view === 'player' && appState.activeSession && (
          <MeditationPlayer session={appState.activeSession} onExit={handleExitPlayer} />
        )}

      </main>

      {/* Persistent Chat Bot */}
      <ChatWidget />
    </div>
  );
};

export default App;
