'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import MainButton from '@/components/MainButton';
import StatsBar from '@/components/StatsBar';
import { scenes, type Choice } from '@/lib/story'; // Added Type Import
import { loadGame, saveGame, clearGame, type GameState } from '@/lib/storage';

export default function Game() {
  const [state, setState] = useState<GameState>({ currentScene: 0, level: 1, stats: { strength: 0, magic: 0, agility: 0 } });
  const [currentScene, setCurrentScene] = useState(scenes[0]);
  const [chatHistory, setChatHistory] = useState<Array<{ choice: string; level: number }>>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = loadGame();
    setState(loaded);
    const scene = scenes[loaded.currentScene] || scenes[0];
    setCurrentScene(scene);
    setIsLoading(false);
  }, []);

  // Fixed indexing error by typing 'choice' as 'Choice'
  const selectChoice = (choice: Choice) => {
    const newScene = scenes[choice.next] || scenes[0];
    const newStats = { ...state.stats };
    
    // Explicitly using the stat type to satisfy the TS compiler
    const statToUpdate = choice.stat;
    newStats[statToUpdate] += 1;
    
    const newLevel = choice.levelUp ? state.level + 1 : state.level;
    
    const newState: GameState = { 
      currentScene: choice.next, 
      stats: newStats, 
      level: newLevel 
    };
    setState(newState);
    setCurrentScene(newScene);
    saveGame(newState);
    
    setChatHistory(prev => [...prev, { choice: choice.label, level: newLevel }]);
  };

  const resetGame = () => {
    clearGame();
    window.location.href = '/game';
  };

  if (isLoading) {
    return (
      <main className="min-h-screen w-screen flex items-center justify-center bg-black text-white">
        <div className="text-2xl animate-pulse">Loading Adventure...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-screen flex flex-col lg:flex-row p-0 overflow-hidden bg-black">
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 1,
          backgroundImage: currentScene.bg ? `url('${currentScene.bg}')` : 'none',
          backgroundColor: '#0f172a',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.6,
          transition: 'background-image 0.8s ease-in-out'
        }}
      />
      
      <div className="relative z-10 flex flex-col flex-1 min-h-screen p-4 sm:p-6 lg:p-8 gap-6 justify-between lg:w-3/4 overflow-y-auto">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <StatsBar level={state.level} stats={state.stats} />
            <Link 
              href="/"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition"
            >
              🏠 Home
            </Link>
          </div>

          <div className="flex justify-center mt-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }}
              key={currentScene.hero}
              className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 relative"
            >
              {currentScene.hero ? (
                <Image 
                  src={currentScene.hero} 
                  alt="Hero" 
                  fill 
                  className="object-cover rounded-full border-4 border-white/50 shadow-2xl"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full rounded-full bg-blue-600 flex items-center justify-center text-5xl">🧙‍♂️</div>
              )}
            </motion.div>
          </div>
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            key={currentScene.id}
            className="flex-1 flex items-center justify-center"
          >
            <div className="bg-black/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border-2 border-indigo-500/50 text-white text-lg sm:text-xl lg:text-2xl leading-relaxed text-center shadow-2xl max-w-2xl w-full">
              {currentScene.text}
            </div>
          </motion.div>
        </AnimatePresence>
        
        {currentScene.choices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-10">
            {currentScene.choices.map((choice, i) => (
              <MainButton 
                key={i} 
                label={choice.label} 
                icon={choice.icon} 
                onClick={() => selectChoice(choice)} 
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-4 justify-center pb-10">
            <button
              onClick={resetGame}
              className="flex-1 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-xl font-bold rounded-3xl shadow-2xl transition"
            >
              🔄 Restart Adventure
            </button>
            <Link
              href="/"
              className="flex-1 px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white text-xl font-bold rounded-3xl shadow-2xl text-center flex items-center justify-center"
            >
              🏠 Home
            </Link>
          </div>
        )}
      </div>
      
      <div className="hidden lg:flex lg:flex-col lg:w-1/4 bg-black/90 border-l border-white/10 p-6 overflow-hidden relative z-20">
        <h3 className="text-xl font-bold mb-4 text-indigo-400">📜 Adventure Log</h3>
        <div className="flex-1 overflow-y-auto space-y-2 text-white">
          {chatHistory.map((entry, i) => (
            <div key={i} className="p-2 border-b border-white/5">
              <span className="text-yellow-400 font-bold">Lv{entry.level}</span>: {entry.choice}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
