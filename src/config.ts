import type { GameMode, LevelKey } from './types';

// ── Reglas de juego ────────────────────────────────────────────────
export const INITIAL_LIVES = 3;

// ── Puntos ─────────────────────────────────────────────────────────
/** Acierto sin errores en la pregunta. */
export const POINTS_CLEAN = 10;
/** Acierto después de fallar en la pregunta. */
export const POINTS_RETRY = 5;
/** Costo en puntos de una vida extra al quedarte sin vidas. */
export const LIFE_COST = 100;

// ── Niveles ────────────────────────────────────────────────────────
export interface LevelInfo {
  key: LevelKey;
  label: string;
  sub: string;
  /** carácter caligráfico decorativo de la tarjeta */
  char: string;
  /** gradiente y borde de la tarjeta (literales para que Tailwind las genere) */
  tileClass: string;
  charClass: string;
  wide?: boolean;
}

export const LEVEL_INFO: LevelInfo[] = [
  {
    key: '1',
    label: 'HSK 1',
    sub: 'Básico',
    char: '一',
    tileClass: 'border-[#7E2F22] from-[#581E16] to-[#31110D]',
    charClass: 'text-[#E2483D]',
  },
  {
    key: '2',
    label: 'HSK 2',
    sub: 'Elemental',
    char: '二',
    tileClass: 'border-[#7D5E1C] from-[#54400F] to-[#2E2308]',
    charClass: 'text-[#EFBE52]',
  },
  {
    key: '3',
    label: 'HSK 3',
    sub: 'Intermedio',
    char: '三',
    tileClass: 'border-[#1F6B50] from-[#0F4634] to-[#0A2A20]',
    charClass: 'text-[#34B388]',
  },
  {
    key: '12',
    label: 'HSK 1-2',
    sub: 'Combinado',
    char: '合',
    tileClass: 'border-[#27567A] from-[#163A55] to-[#0D2233]',
    charClass: 'text-[#4FA3D9]',
  },
  {
    key: '123',
    label: 'HSK 1-3',
    sub: 'Todo el mazo',
    char: '全',
    tileClass: 'border-[#54317E] from-[#3B2158] to-[#221234]',
    charClass: 'text-[#9D6BD9]',
    wide: true,
  },
];

// ── Modos de juego ─────────────────────────────────────────────────
export interface ModeInfo {
  key: GameMode;
  icon: string;
  title: string;
  description: string;
  enabled: boolean;
  /** clases del cuadradito de ícono (literales para que Tailwind las genere) */
  iconClass: string;
}

export const MODE_INFO: ModeInfo[] = [
  {
    key: 'four-hanzi',
    icon: '汉',
    title: '4 hanzi',
    description: 'Leé el pinyin y elegí el carácter',
    enabled: true,
    iconClass: 'bg-crimson/15 border-crimson/40 text-crimson',
  },
  {
    key: 'four-pinyin',
    icon: '🔊',
    title: '4 pinyin',
    description: 'Mirá el carácter y elegí el pinyin',
    enabled: true,
    iconClass: 'bg-azure/15 border-azure/40 text-azure',
  },
  {
    key: 'quiz-easy',
    icon: '✏️',
    title: 'Quiz fácil',
    description: 'Escribí el significado en español',
    enabled: true,
    iconClass: 'bg-jade/15 border-jade/40 text-jade',
  },
  {
    key: 'quiz-hard',
    icon: '🔥',
    title: 'Quiz difícil',
    description: 'Escribí el pinyin con tonos',
    enabled: true,
    iconClass: 'bg-gold/15 border-gold/40 text-gold',
  },
  {
    key: 'time-attack',
    icon: '⏱️',
    title: 'Contrarreloj',
    description: 'Próximamente',
    enabled: false,
    iconClass: 'bg-violet/15 border-violet/40 text-violet',
  },
  {
    key: 'drag-drop',
    icon: '🧩',
    title: 'Arrastrar y soltar',
    description: 'Próximamente',
    enabled: false,
    iconClass: 'bg-paper/10 border-paper/30 text-paper',
  },
];
