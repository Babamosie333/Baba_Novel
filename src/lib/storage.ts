export interface GameState {
  currentScene: number;
  level: number;
  stats: { strength: number; magic: number; agility: number };
}

const GAME_KEY = 'isekai-reborn-save';

export function loadGame(): GameState {
  if (typeof window === 'undefined') {
    return { currentScene: 0, level: 1, stats: { strength: 0, magic: 0, agility: 0 } };
  }
  const saved = localStorage.getItem(GAME_KEY);
  return saved 
    ? JSON.parse(saved) 
    : { currentScene: 0, level: 1, stats: { strength: 0, magic: 0, agility: 0 } };
}

export function saveGame(state: GameState) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(GAME_KEY, JSON.stringify(state));
  }
}

export function clearGame() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(GAME_KEY);
  }
}
