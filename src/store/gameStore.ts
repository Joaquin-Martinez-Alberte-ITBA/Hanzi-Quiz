import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameMode, GameState, GameStatus, HanziEntry, LevelKey } from '../types';
import { INITIAL_LIVES, POINTS_CLEAN, POINTS_RETRY } from '../config';
import { getPool } from '../data';
import { shuffle } from '../utils/shuffle';
import { useProgressStore } from './progressStore';

interface GameStore extends GameState {
  status: GameStatus;
  /** hubo al menos un error en la pregunta actual */
  failedCurrent: boolean;
  /** sin vidas: esperando que el jugador se rescate o termine la ronda */
  awaitingRescue: boolean;
  /** la ronda se completó entera (no terminó por quedarse sin vidas) */
  roundCompleted: boolean;
  /** esta ronda dejó el nivel completado por primera vez */
  levelJustCompleted: boolean;
  /** puntos ganados en esta ronda (ya sumados al balance global) */
  pointsRound: number;
  /** entradas falladas, para repasar en resultados */
  mistakes: HanziEntry[];
  bestStreak: number;

  startGame: (mode: GameMode, level: LevelKey) => void;
  registerCorrect: () => void;
  registerWrong: () => void;
  /** +1 vida (el pago, en puntos o video, lo resuelve quien llama) */
  rescue: () => void;
  /** rendirse sin vidas: revela la respuesta y deja terminar la ronda */
  surrender: () => void;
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
  awaitingRescue: false,
  roundCompleted: false,
  levelJustCompleted: false,
  pointsRound: 0,
  mistakes: [] as HanziEntry[],
  bestStreak: 0,
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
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
        if (state.answered || state.awaitingRescue || state.status !== 'playing') return;
        const cleanHit = !state.failedCurrent;
        const gained = cleanHit ? POINTS_CLEAN : POINTS_RETRY;
        const streak = cleanHit ? state.streak + 1 : 0;
        useProgressStore.getState().addPoints(gained);
        set({
          answered: true,
          correctCount: cleanHit ? state.correctCount + 1 : state.correctCount,
          streak,
          bestStreak: Math.max(state.bestStreak, streak),
          answers: [...state.answers, cleanHit],
          pointsRound: state.pointsRound + gained,
        });
      },

      registerWrong: () => {
        const state = get();
        if (state.answered || state.awaitingRescue || state.status !== 'playing') return;
        const lives = state.lives - 1;
        const current = state.questions[state.currentIndex];
        const mistakes = state.mistakes.some((m) => m.hanzi === current.hanzi)
          ? state.mistakes
          : [...state.mistakes, current];

        if (lives <= 0) {
          // Sin vidas: se ofrece el rescate (puntos o video) antes de terminar.
          set({
            lives: 0,
            streak: 0,
            failedCurrent: true,
            mistakes,
            awaitingRescue: true,
          });
        } else {
          set({ lives, streak: 0, failedCurrent: true, mistakes });
        }
      },

      rescue: () => {
        if (!get().awaitingRescue) return;
        set({ lives: 1, awaitingRescue: false });
      },

      surrender: () => {
        const state = get();
        if (!state.awaitingRescue) return;
        set({
          awaitingRescue: false,
          answered: true,
          answers: [...state.answers, false],
        });
      },

      nextQuestion: () => {
        const state = get();
        if (!state.answered || state.status !== 'playing') return;
        if (state.lives <= 0) {
          set({ status: 'finished', roundCompleted: false });
          return;
        }
        const isLast = state.currentIndex + 1 >= state.questions.length;
        if (isLast) {
          // Ronda entera completada: el nivel queda como completado
          // (se puede seguir jugando igual, repitiendo el mismo pool).
          const firstTime = useProgressStore.getState().markCompleted(state.level);
          set({
            status: 'finished',
            roundCompleted: true,
            levelJustCompleted: firstTime,
          });
        } else {
          set({
            currentIndex: state.currentIndex + 1,
            answered: false,
            failedCurrent: false,
          });
        }
      },

      reset: () => set({ status: 'idle', ...initialRound }),
    }),
    // v3: quiz-easy y quiz-hard intercambiaron formato; descarta rondas viejas
    { name: 'hanzi-quiz-round', version: 3 },
  ),
);
