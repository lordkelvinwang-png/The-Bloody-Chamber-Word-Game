import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioControllerProps {
  isPlaying: boolean;
}

// Cinematic Dark Ambient Music - High Reliability URL
const AMBIENT_URL = "https://cdn.pixabay.com/download/audio/2024/04/12/audio_659080b064.mp3?filename=dark-ambient-horror-atmosphere-205151.mp3";

export const AudioController: React.FC<AudioControllerProps> = ({ isPlaying }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio(AMBIENT_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.35;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying && !isMuted) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.warn("Autoplay prevented by browser. Music will start on user interaction.", error);
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, isMuted]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
  };

  if (!isPlaying) return null;

  return (
    <button 
      onClick={toggleMute}
      aria-label={isMuted ? "Unmute Ambient Music" : "Mute Ambient Music"}
      className="fixed bottom-6 right-6 z-[100] p-4 rounded-full bg-black/60 border border-amber-900/40 text-amber-600 hover:text-amber-200 hover:border-amber-400 hover:scale-110 transition-all duration-500 backdrop-blur-sm shadow-2xl"
    >
      {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
    </button>
  );
};