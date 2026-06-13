export type GameMode = 'dual' | 'solo';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'custom';
export type GameStatus = 'idle' | 'countdown' | 'playing' | 'finished';
export type PlayerId = 'player1' | 'player2';
export type Winner = 'player1' | 'player2' | 'ghost' | 'draw' | null;

export interface PlayerState {
  input: string;
  correctChars: number;
  incorrectChars: number;
  totalKeystrokes: number;
  startTime: number | null;
  endTime: number | null;
  wpm: number;
  accuracy: number;
  progress: number;
  isFinished: boolean;
  errorShake: boolean;
}

export interface Article {
  id: string;
  title: string;
  text: string;
  difficulty: Exclude<Difficulty, 'custom'>;
  wordCount: number;
  charCount: number;
}

export interface RecordEntry {
  wpm: number;
  accuracy: number;
  date: string;
}

export interface Records {
  easy: RecordEntry | null;
  medium: RecordEntry | null;
  hard: RecordEntry | null;
  custom: RecordEntry | null;
}

export interface GameStoreState {
  mode: GameMode;
  difficulty: Difficulty;
  articleText: string;
  articleTitle: string;
  countdownDuration: number;
  status: GameStatus;
  countdown321: number;
  gameStartTime: number | null;
  gameEndTime: number | null;
  timeRemaining: number;
  elapsedTime: number;
  player1: PlayerState;
  player2: PlayerState;
  ghostPlayer: PlayerState;
  winner: Winner;
  isNewRecord: boolean;
  records: Records;

  setMode: (mode: GameMode) => void;
  setDifficulty: (d: Difficulty) => void;
  setArticle: (text: string, title: string, diff: Difficulty) => void;
  setCountdownDuration: (seconds: number) => void;
  startCountdown: () => void;
  startGame: () => void;
  updatePlayerInput: (playerId: PlayerId, value: string) => void;
  tick: () => void;
  endGame: () => void;
  resetGame: () => void;
  fullReset: () => void;
  saveRecord: () => void;
  loadRecords: () => void;
}

export const createInitialPlayerState = (): PlayerState => ({
  input: '',
  correctChars: 0,
  incorrectChars: 0,
  totalKeystrokes: 0,
  startTime: null,
  endTime: null,
  wpm: 0,
  accuracy: 100,
  progress: 0,
  isFinished: false,
  errorShake: false,
});
