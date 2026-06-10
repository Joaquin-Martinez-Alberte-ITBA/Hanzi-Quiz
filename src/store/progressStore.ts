import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LevelKey } from '../types';

interface ProgressStore {
  /** puntos acumulados, compartidos entre niveles y modos */
  points: number;
  /** niveles completados (se terminó una ronda entera del pool) */
  completedLevels: Partial<Record<LevelKey, boolean>>;

  addPoints: (amount: number) => void;
  /** devuelve false si no alcanzan los puntos (no descuenta) */
  spendPoints: (amount: number) => boolean;
  isCompleted: (level: LevelKey) => boolean;
  /** marca el nivel como completado; devuelve si es la primera vez */
  markCompleted: (level: LevelKey) => boolean;
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      points: 0,
      completedLevels: {},

      addPoints: (amount) => set({ points: get().points + amount }),

      spendPoints: (amount) => {
        if (get().points < amount) return false;
        set({ points: get().points - amount });
        return true;
      },

      isCompleted: (level) => get().completedLevels[level] === true,

      markCompleted: (level) => {
        if (get().isCompleted(level)) return false;
        set({ completedLevels: { ...get().completedLevels, [level]: true } });
        return true;
      },
    }),
    { name: 'hanzi-quiz-progress', version: 2 },
  ),
);
