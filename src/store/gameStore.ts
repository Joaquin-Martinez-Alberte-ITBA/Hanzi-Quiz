import { create } from 'zustand';
import type { GameMode, GameState, GameStatus, HanziEntry, LevelKey } from '../types';
import { getPool } from '../data';
import { shuffle } from '../utils/shuffle';

export const INITIAL_LIVES = 3;

interface GameStore extends GameState {
  status: GameStatus;
  /** hubo al menos un error en la pregunta actual */
  failedCurrent: boolean;
  /** entradas falladas, para repasar en resultados */
  mistakes: HanziEntry[];
  bestStreak: number;

  startGame: (mode: GameMode, level: LevelKey) => void;
  registerCorrect: () => void;
  registerWrong: () => void;
  nextQuestion: () => void;
  reset: () => void;
}

const initialRound = {
  questions: [] as HanziEntry[],
  currentIndex: 0,
  lives: INITIAL_LIVES,
  correctCount: 0,
  streak: 0,
  answers: [] as boolean[],
  answered: false,
  failedCurrent: false,
  mistakes: [] as HanziEntry[],
  bestStreak: 0,
};

export const useGameStore = create<GameStore>((set, get) => ({
  mode: 'four-hanzi',
  level: '1',
  status: 'idle',
  ...initialRound,

  startGame: (mode, level) =>
    set({
      mode,
      level,
      status: 'playing',
      ...initialRound,
      questions: shuffle(getPool(level)),
    }),

  // La pregunta cuenta como acierto solo si no hubo errores en ella.
  registerCorrect: () => {
    const state = get();
    if (state.answered || state.status !== 'playing') return;
    const cleanHit = !state.failedCurrent;
    const streak = cleanHit ? state.streak + 1 : 0;
    set({
      answered: true,
      correctCount: cleanHit ? state.correctCount + 1 : state.correctCount,
      streak,
      bestStreak: Math.max(state.bestStreak, streak),
      answers: [...state.answers, cleanHit],
    });
  },

  registerWrong: () => {
    const state = get();
    if (state.answered || state.status !== 'playing') return;
    const lives = state.lives - 1;
    const current = state.questions[state.currentIndex];
    const mistakes = state.failedCurrent
      ? state.mistakes
      : [...state.mistakes, current];

    if (lives <= 0) {
      // Sin vidas: se revela la respuesta y la ronda termina al avanzar.
      set({
        lives: 0,
        streak: 0,
        failedCurrent: true,
        mistakes,
        answered: true,
        answers: [...state.answers, false],
      });
    } else {
      set({ lives, streak: 0, failedCurrent: true, mistakes });
    }
  },

  nextQuestion: () => {
    const state = get();
    if (!state.answered || state.status !== 'playing') return;
    const isLast = state.currentIndex + 1 >= state.questions.length;
    if (state.lives <= 0 || isLast) {
      set({ status: 'finished' });
    } else {
      set({
        currentIndex: state.currentIndex + 1,
        answered: false,
        failedCurrent: false,
      });
    }
  },

  reset: () => set({ status: 'idle', ...initialRound }),
}));
