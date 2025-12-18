import React, { useState } from 'react';
import { GameInterface } from './components/GameInterface';
import { AudioController } from './components/AudioController';
import { Skull, Fingerprint } from 'lucide-react';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [key, setKey] = useState(0);

  const startGame = () => {
    setHasStarted(true);
  };

  const resetGame = () => {
    setHasStarted(false);
    setKey(prev => prev + 1);
  };

  return (
    <div className="relative min-h-screen bg-[#020202] overflow-hidden selection:bg-red-950 selection:text-white">
      {/* Cinematic Backgrounds */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
      <div className="fixed inset-0 pointer-events-none z-10 candle-flicker"></div>
      
      {/* Blood Smoke Effect (Pseudo) */}
      <div className="absolute inset-0 z-5 pointer-events-none opacity-10">
        <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-gradient-to-tr from-red-950/40 via-transparent to-amber-950/20 animate-pulse duration-[8000ms]"></div>
      </div>

      <AudioController isPlaying={hasStarted} />

      <main className="relative z-20 min-h-screen flex flex-col">
        {!hasStarted ? (
          <div className="flex-grow flex flex-col items-center justify-center p-8 animate-in fade-in duration-[2500ms]">
            <div className="text-center space-y-16">
              <header className="relative">
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 opacity-20">
                    <Skull size={120} strokeWidth={0.5} className="text-amber-900" />
                </div>
                <h1 className="text-7xl md:text-9xl font-heading text-amber-900/20 tracking-[0.6em] uppercase absolute inset-0 blur-lg select-none">
                  Bloody
                </h1>
                <h1 className="text-7xl md:text-9xl font-heading text-amber-900 tracking-[0.4em] uppercase relative drop-shadow-[0_10px_20px_rgba(0,0,0,1)]">
                  The Bloody
                </h1>
                <h1 className="text-6xl md:text-8xl font-heading text-amber-600/60 tracking-[0.2em] uppercase mt-2 translate-x-8">
                  Chamber
                </h1>
              </header>

              <div className="w-64 h-[1px] bg-gradient-to-r from-transparent via-amber-900/50 to-transparent mx-auto"></div>
              
              <div className="max-w-md mx-auto space-y-8">
                <p className="text-amber-100/30 font-serif italic text-xl tracking-[0.1em] leading-loose">
                  "I was seventeen and knew nothing of the world, but I knew the scent of a predator when I crossed his threshold."
                </p>
                <p className="text-amber-900/20 uppercase text-[10px] tracking-[0.8em] font-heading">
                  Sensory Gothic Horror
                </p>
              </div>

              <div className="pt-10">
                <button 
                  onClick={startGame}
                  className="group relative px-24 py-7 bg-transparent overflow-hidden border border-amber-900/40 hover:border-amber-500 transition-all duration-1000"
                >
                  <div className="absolute inset-0 bg-amber-950/0 group-hover:bg-amber-950/10 transition-all duration-1000"></div>
                  <span className="relative z-10 font-heading text-amber-800 group-hover:text-amber-100 tracking-[0.8em] uppercase text-sm transition-colors duration-700">
                    Accept the Key
                  </span>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[1px] bg-amber-500/30 transition-all duration-1000"></div>
                </button>
              </div>

              <footer className="pt-32 flex items-center justify-center gap-10 text-amber-900/10 text-[9px] uppercase tracking-[0.6em] font-heading">
                <div className="flex items-center gap-3">
                  <Fingerprint size={12} />
                  <span>The Price is Blood</span>
                </div>
              </footer>
            </div>
          </div>
        ) : (
          <div className="flex-grow pt-8 overflow-y-auto">
            <GameInterface key={key} onGameEnd={resetGame} playSound={() => {}} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;