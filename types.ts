export enum GameState {
  START = 'START',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export interface PlayerStats {
  obedience: number;
  knowledge: number;
  hasBloodiedKey: boolean;
  befriendedPianoTuner: boolean;
  calledMother: boolean;
}

export interface StoryOption {
  label: string;
  nextStepId: string;
  action?: (stats: PlayerStats) => PlayerStats; // Function to modify stats
  description?: string; // Short flavor text for the button
}

export interface StoryNode {
  id: string;
  baseText: string; // The original simple text (fallback)
  contextDescription: string; // Used for Gemini prompt to generate rich text
  options: StoryOption[];
  isEnding?: boolean;
}

export interface GameContextType {
  currentText: string;
  isGenerating: boolean;
  stats: PlayerStats;
  makeChoice: (option: StoryOption) => void;
  resetGame: () => void;
  gameState: GameState;
  playSound: (type: 'bgm' | 'sfx') => void;
}