import { create } from 'zustand';
import type { GameStoreState, PlayerState, Difficulty, GameMode, PlayerId, Winner } from '@/types';
import { createInitialPlayerState } from '@/types';
import {
  calculateWPM,
  calculateAccuracy,
  calculateProgress,
  validateInput,
} from '@/utils/calculate';
import { loadRecords, checkAndUpdateRecord } from '@/utils/storage';

const determineWinner = (
  mode: GameMode,
  p1: PlayerState,
  p2: PlayerState,
  ghost: PlayerState
): Winner => {
  if (mode === 'solo') {
    if (p1.wpm === 0 && p2.wpm === 0) return null;
    if (ghost.wpm === 0) return 'player1';
    if (p1.isFinished && !ghost.isFinished) return 'player1';
    if (!p1.isFinished && ghost.isFinished) return 'ghost';
    if (p1.wpm > ghost.wpm) return 'player1';
    if (p1.wpm < ghost.wpm) return 'ghost';
    if (p1.accuracy > ghost.accuracy) return 'player1';
    if (p1.accuracy < ghost.accuracy) return 'ghost';
    return 'draw';
  }

  if (p1.wpm === 0 && p2.wpm === 0) return null;
  if (p1.isFinished && !p2.isFinished) return 'player1';
  if (!p1.isFinished && p2.isFinished) return 'player2';
  if (p1.progress > p2.progress) return 'player1';
  if (p1.progress < p2.progress) return 'player2';
  if (p1.wpm > p2.wpm) return 'player1';
  if (p1.wpm < p2.wpm) return 'player2';
  if (p1.accuracy > p2.accuracy) return 'player1';
  if (p1.accuracy < p2.accuracy) return 'player2';
  return 'draw';
};

export const useGameStore = create<GameStoreState>((set, get) => ({
  mode: 'dual',
  difficulty: 'medium',
  articleText: '',
  articleTitle: '',
  countdownDuration: 60,
  status: 'idle',
  countdown321: 3,
  gameStartTime: null,
  gameEndTime: null,
  timeRemaining: 60,
  elapsedTime: 0,
  player1: createInitialPlayerState(),
  player2: createInitialPlayerState(),
  ghostPlayer: createInitialPlayerState(),
  winner: null,
  isNewRecord: false,
  records: loadRecords(),

  setMode: (mode: GameMode) => set({ mode }),

  setDifficulty: (d: Difficulty) => set({ difficulty: d }),

  setArticle: (text: string, title: string, diff: Difficulty) =>
    set({
      articleText: text,
      articleTitle: title,
      difficulty: diff,
      timeRemaining: get().countdownDuration,
    }),

  setCountdownDuration: (seconds: number) =>
    set({
      countdownDuration: seconds,
      timeRemaining: seconds,
    }),

  startCountdown: () => {
    set({
      status: 'countdown',
      countdown321: 3,
      player1: createInitialPlayerState(),
      player2: createInitialPlayerState(),
      ghostPlayer: createInitialPlayerState(),
      winner: null,
      isNewRecord: false,
      gameStartTime: null,
      gameEndTime: null,
      elapsedTime: 0,
      timeRemaining: get().countdownDuration,
    });
  },

  startGame: () => {
    const { mode, records, difficulty } = get();
    const now = Date.now();
    const ghost = createInitialPlayerState();

    if (mode === 'solo') {
      const best = records[difficulty];
      if (best) {
        const totalChars = get().articleText.length;
        const totalTimeMs = (totalChars / 5 / best.wpm) * 60000;
        ghost.wpm = best.wpm;
        ghost.accuracy = best.accuracy;
        ghost.startTime = now;
        ghost.endTime = now + totalTimeMs;
      }
    }

    set({
      status: 'playing',
      gameStartTime: now,
      player1: { ...get().player1, startTime: now },
      player2: { ...get().player2, startTime: now },
      ghostPlayer: ghost,
    });
  },

  updatePlayerInput: (playerId: PlayerId, value: string) => {
    const state = get();
    if (state.status !== 'playing') return;

    const player = state[playerId];
    if (player.isFinished) return;

    const target = state.articleText;
    const now = Date.now();
    const oldCorrect = player.correctChars;

    const prevLen = player.input.length;
    const newLen = value.length;
    const addedKeystrokes = newLen > prevLen ? newLen - prevLen : 0;

    const validation = validateInput(value, target);
    const totalKeystrokes = player.totalKeystrokes + addedKeystrokes;

    const wpm = calculateWPM(validation.correctChars, player.startTime, now);
    const accuracy = calculateAccuracy(validation.correctChars, totalKeystrokes);
    const progress = calculateProgress(validation.correctChars, target.length);

    const hadError = validation.incorrectChars > player.incorrectChars;

    const updatedPlayer: PlayerState = {
      ...player,
      input: value,
      correctChars: validation.correctChars,
      incorrectChars: validation.incorrectChars,
      totalKeystrokes,
      wpm,
      accuracy,
      progress,
      isFinished: validation.isFinished,
      endTime: validation.isFinished ? now : null,
      errorShake: hadError,
    };

    set({ [playerId]: updatedPlayer } as Partial<GameStoreState>);

    if (hadError) {
      setTimeout(() => {
        set((s) => ({
          [playerId]: { ...s[playerId], errorShake: false },
        } as Partial<GameStoreState>));
      }, 400);
    }

    const currentState = get();
    if (
      currentState.mode === 'dual' &&
      (currentState.player1.isFinished || currentState.player2.isFinished)
    ) {
      setTimeout(() => get().endGame(), 300);
    }
    if (
      currentState.mode === 'solo' &&
      currentState.player1.isFinished
    ) {
      setTimeout(() => get().endGame(), 300);
    }
  },

  tick: () => {
    const state = get();
    if (state.status === 'countdown') {
      const next = state.countdown321 - 1;
      if (next <= 0) {
        get().startGame();
      } else {
        set({ countdown321: next });
      }
      return;
    }

    if (state.status !== 'playing') return;

    const now = Date.now();
    const elapsed = state.gameStartTime ? Math.round((now - state.gameStartTime) / 1000) : 0;
    const remaining = state.countdownDuration > 0 ? Math.max(0, state.countdownDuration - elapsed) : 0;

    const p1 = state.player1;
    const p2 = state.player2;
    const target = state.articleText;

    if (!p1.isFinished) {
      const wpm = calculateWPM(p1.correctChars, p1.startTime, now);
      const accuracy = calculateAccuracy(p1.correctChars, p1.totalKeystrokes);
      set({
        player1: { ...p1, wpm, accuracy },
      });
    }

    if (state.mode === 'dual' && !p2.isFinished) {
      const wpm = calculateWPM(p2.correctChars, p2.startTime, now);
      const accuracy = calculateAccuracy(p2.correctChars, p2.totalKeystrokes);
      set({
        player2: { ...p2, wpm, accuracy },
      });
    }

    if (state.mode === 'solo') {
      const ghost = state.ghostPlayer;
      if (ghost.wpm > 0 && ghost.startTime) {
        const ghostElapsed = (now - ghost.startTime) / 60000;
        const ghostCorrect = Math.min(target.length, Math.round(ghost.wpm * 5 * ghostElapsed));
        const ghostProgress = calculateProgress(ghostCorrect, target.length);
        set({
          ghostPlayer: {
            ...ghost,
            correctChars: ghostCorrect,
            progress: ghostProgress,
            isFinished: ghostCorrect >= target.length,
          },
        });
      }
    }

    set({
      elapsedTime: elapsed,
      timeRemaining: remaining,
    });

    if (state.countdownDuration > 0 && remaining <= 0) {
      get().endGame();
    }
  },

  endGame: () => {
    const state = get();
    if (state.status === 'finished') return;

    const now = Date.now();
    const p1Final: PlayerState = {
      ...state.player1,
      endTime: state.player1.endTime ?? now,
      isFinished: state.player1.isFinished || true,
    };
    const p2Final: PlayerState = {
      ...state.player2,
      endTime: state.player2.endTime ?? now,
      isFinished: state.player2.isFinished || true,
    };

    const winner = determineWinner(state.mode, p1Final, p2Final, state.ghostPlayer);

    const target = state.articleText;
    const p1FinalWpm = calculateWPM(p1Final.correctChars, p1Final.startTime, p1Final.endTime ?? now);
    p1Final.wpm = p1FinalWpm;
    p1Final.progress = calculateProgress(p1Final.correctChars, target.length);

    if (state.mode === 'dual') {
      const p2FinalWpm = calculateWPM(p2Final.correctChars, p2Final.startTime, p2Final.endTime ?? now);
      p2Final.wpm = p2FinalWpm;
      p2Final.progress = calculateProgress(p2Final.correctChars, target.length);
    }

    let isNewRecord = false;
    let newRecords = state.records;

    if (state.mode === 'solo' && p1Final.correctChars > 0) {
      const result = checkAndUpdateRecord(
        state.records,
        state.difficulty,
        p1Final.wpm,
        p1Final.accuracy
      );
      isNewRecord = result.updated;
      newRecords = result.newRecords;
    }

    set({
      status: 'finished',
      gameEndTime: now,
      player1: p1Final,
      player2: p2Final,
      winner,
      isNewRecord,
      records: newRecords,
    });
  },

  resetGame: () => {
    set({
      status: 'idle',
      countdown321: 3,
      gameStartTime: null,
      gameEndTime: null,
      elapsedTime: 0,
      timeRemaining: get().countdownDuration,
      player1: createInitialPlayerState(),
      player2: createInitialPlayerState(),
      ghostPlayer: createInitialPlayerState(),
      winner: null,
      isNewRecord: false,
    });
  },

  fullReset: () => {
    set({
      mode: 'dual',
      difficulty: 'medium',
      articleText: '',
      articleTitle: '',
      countdownDuration: 60,
      status: 'idle',
      countdown321: 3,
      gameStartTime: null,
      gameEndTime: null,
      timeRemaining: 60,
      elapsedTime: 0,
      player1: createInitialPlayerState(),
      player2: createInitialPlayerState(),
      ghostPlayer: createInitialPlayerState(),
      winner: null,
      isNewRecord: false,
    });
  },

  saveRecord: () => {
    get().records;
  },

  loadRecords: () => {
    set({ records: loadRecords() });
  },
}));
