import type { GameMode } from './types';

// ── Reglas de juego ────────────────────────────────────────────────
export const INITIAL_LIVES = 3;

// ── Puntos ─────────────────────────────────────────────────────────
/** Acierto sin errores en la pregunta. */
export const POINTS_CLEAN = 10;
/** Acierto después de fallar en la pregunta. */
export const POINTS_RETRY = 5;
/** Costo en puntos de una vida extra al quedarte sin vidas. */
export const LIFE_COST = 100;

// ── Modos de juego ─────────────────────────────────────────────────
export interface ModeInfo {
  key: GameMode;
  icon: string;
  title: string;
  description: string;
  enabled: boolean;
}

export const MODE_INFO: ModeInfo[] = [
  {
    key: 'four-hanzi',
    icon: '汉',
    title: '4 hanzi',
    description: 'Leé el pinyin y elegí el carácter',
    enabled: true,
  },
  {
    key: 'four-pinyin',
    icon: '🔊',
    title: '4 pinyin',
    description: 'Mirá el carácter y elegí el pinyin',
    enabled: true,
  },
  {
    key: 'quiz-easy',
    icon: '✏️',
    title: 'Quiz fácil',
    description: 'Escribí el significado en español',
    enabled: true,
  },
  {
    key: 'quiz-hard',
    icon: '🔥',
    title: 'Quiz difícil',
    description: 'Escribí el pinyin con tonos',
    enabled: true,
  },
  {
    key: 'time-attack',
    icon: '⏱️',
    title: 'Contrarreloj',
    description: 'Próximamente',
    enabled: false,
  },
  {
    key: 'drag-drop',
    icon: '🧩',
    title: 'Arrastrar y soltar',
    description: 'Próximamente',
    enabled: false,
  },
];
