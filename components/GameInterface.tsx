import React, { useEffect, useState, useRef } from 'react';
import { generateNarrative } from '../services/geminiService';
import { STORY_NODES, INITIAL_STATS } from '../constants';
import { PlayerStats, StoryOption } from '../types';
import { Skull, Key, RefreshCw, Zap, ShieldCheck } from 'lucide-react';

interface GameInterfaceProps {
  onGameEnd: () => void;
  playSound: (type: 'bgm' | 'sfx') => void;
}

const StatBar: React.FC<{ label: string; value: number; color: string; icon: React.ReactNode }> = ({ label, value, color, icon }) => {
  const widthPercentage = Math.min((value / 12) * 100, 100);
  
  return (
    <div className="flex-1 px-4 py-1">
      <div className="flex items-center justify-between mb-1 px-1">
        <div className="flex items-center gap-2 text-amber-200/40 font-heading text-[10px] tracking-[0.2em] uppercase">
          {icon}
          <span>{label}</span>
        </div>
        <span className="text-[10px] text-amber-500/20 font-serif italic">{value}</span>
      </div>
      <div className="stat-bar-container h-2 w-full rounded-sm">
        <div 
          className="stat-bar-fill rounded-sm" 
          style={{ width: `${widthPercentage}%`, backgroundColor: color, color: color }}
        />
      </div>
    </div>
  );
};

export const GameInterface: React.FC<GameInterfaceProps> = ({ onGameEnd, playSound }) => {
  const [currentNodeId, setCurrentNodeId] = useState<string>('intro');
  const [stats, setStats] = useState<PlayerStats>(INITIAL_STATS);
  const [finalText, setFinalText] = useState<string>('');
  const [isReady, setIsReady] = useState<boolean>(false);
  const [fadingIn, setFadingIn] = useState<boolean>(false);
  const [gameOverType, setGameOverType] = useState<'win' | 'lose' | null>(null);

  const [typedText, setTypedText] = useState<string>('');
  const typewriterRef = useRef<number | null>(null);

  // Narrative Fetching & Prep
  useEffect(() => {
    const node = STORY_NODES[currentNodeId];
    setIsReady(false);
    setFadingIn(false);

    const prepareNarrative = async () => {
      // Fetch enhanced version in background if possible
      const enhanced = await generateNarrative(node.contextDescription, node.baseText, stats);
      setFinalText(enhanced || node.baseText);
      setIsReady(true);
      setFadingIn(true);
    };

    prepareNarrative();
  }, [currentNodeId]);

  // Typewriter Execution
  useEffect(() => {
    if (!isReady) return;
    
    if (typewriterRef.current) window.clearInterval(typewriterRef.current);
    
    let i = 0;
    setTypedText('');
    
    typewriterRef.current = window.setInterval(() => {
      setTypedText(finalText.slice(0, i));
      i += 3;
      if (i > finalText.length + 5) {
        if (typewriterRef.current) window.clearInterval(typewriterRef.current);
      }
    }, 12);

    return () => {
      if (typewriterRef.current) window.clearInterval(typewriterRef.current);
    };
  }, [finalText, isReady]);

  const handleOptionClick = (option: StoryOption) => {
    setFadingIn(false);
    
    setTimeout(() => {
      let newStats = { ...stats };
      if (option.action) {
        newStats = option.action(newStats);
      }
      setStats(newStats);

      let nextId = option.nextStepId;

      // Special Branching Logic based on user request
      if (nextId === 'check_escape_possibility') {
        // If mother was called, she arrives for victory. Otherwise, villagers catch her.
        nextId = newStats.calledMother ? 'end_win' : 'villager_capture';
      } else if (nextId === 'check_win_condition') {
        // Final stand: victory only if mother was called.
        nextId = newStats.calledMother ? 'end_win' : 'end_lose_final';
      }

      const nextNode = STORY_NODES[nextId];
      if (nextNode.isEnding) {
        const wins = ['end_win', 'end_escape'];
        setGameOverType(wins.includes(nextId) ? 'win' : 'lose');
      }

      setCurrentNodeId(nextId);
    }, 400);
  };

  const currentNode = STORY_NODES[currentNodeId];
  const isEnding = !!gameOverType;

  return (
    <div className="flex flex-col h-full w-full relative z-10 max-w-5xl mx-auto pt-10 pb-32">
      
      {/* Narrative Section */}
      <div className="flex-grow flex items-center justify-center px-6">
        <div 
          className={`w-full max-w-4xl bg-black/95 p-8 md:p-16 gothic-frame paper-texture transition-all duration-1000 transform ${fadingIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        >
          <div className="min-h-[250px] flex flex-col justify-center">
            {isReady ? (
              <p className="text-xl md:text-3xl leading-[1.7] text-amber-50/90 font-serif italic typewriter selection:bg-red-950 selection:text-white whitespace-pre-wrap">
                {typedText}
              </p>
            ) : (
              <div className="flex items-center justify-center gap-4 opacity-20">
                <Skull size={40} className="animate-pulse text-amber-900" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Choices Grid */}
      <div className={`px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-6 w-full transition-all duration-1000 delay-300 ${fadingIn && typedText.length > 20 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {!isEnding ? currentNode.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => handleOptionClick(option)}
            className="option-btn relative px-10 py-6 group overflow-hidden"
          >
            <div className="relative z-10 text-center">
                <span className="block text-lg font-heading text-amber-900 group-hover:text-amber-100 tracking-[0.3em] transition-all duration-300 uppercase">
                  "{option.label}"
                </span>
                {option.description && (
                  <span className="block text-[9px] text-amber-950/20 group-hover:text-amber-700 mt-2 italic transition-all duration-300 uppercase tracking-[0.1em]">
                    {option.description}
                  </span>
                )}
            </div>
          </button>
        )) : (
          <div className="col-span-full text-center py-10">
             <div className="text-6xl font-heading tracking-[0.4em] text-red-950 uppercase mb-12 animate-pulse">
                {gameOverType === 'win' ? 'Freedom' : 'The Silence'}
             </div>
             <button
                onClick={onGameEnd}
                className="inline-flex items-center gap-4 px-16 py-5 bg-black border border-amber-900/40 text-amber-800 hover:text-amber-100 hover:border-amber-400 transition-all duration-1000 uppercase tracking-[0.5em] text-[10px] font-heading"
             >
                <RefreshCw size={14} />
                Break the Dream
             </button>
          </div>
        )}
      </div>

      {/* FIXED FOOTER WITH STAT BARS */}
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-black/95 backdrop-blur-xl border-t border-amber-950/20 px-6 py-6 transition-transform duration-700">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-between max-w-5xl mx-auto">
            <StatBar 
                label="Obedience" 
                value={stats.obedience} 
                color="#22c55e" 
                icon={<ShieldCheck size={14} className="text-green-900/50" />} 
            />
            
            <div className="hidden md:flex flex-col items-center opacity-30">
               <Key size={18} className={stats.hasBloodiedKey ? "text-red-900 animate-pulse drop-shadow-[0_0_8px_#ff0000]" : "text-amber-900"} />
               <div className="h-4 w-[1px] bg-amber-900/50 mt-1"></div>
            </div>

            <StatBar 
                label="Knowledge" 
                value={stats.knowledge} 
                color="#3b82f6" 
                icon={<Zap size={14} className="text-blue-900/50" />} 
            />
        </div>
      </div>
    </div>
  );
};
