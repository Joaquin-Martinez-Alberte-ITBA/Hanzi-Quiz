export interface HanziEntry {
  hanzi: string; // carácter: '我'
  pinyin: string; // pronunciación: 'wǒ'
  meaning: string; // significado en español: 'yo'
  level: 1 | 2 | 3;
}

export type GameMode =
  | 'four-hanzi' // ves pinyin+significado, elegís carácter
  | 'four-pinyin' // ves carácter, elegís pinyin+significado
  | 'quiz-easy' // escribís significado en español
  | 'quiz-hard' // escribís pinyin con tonos
  | 'time-attack' // (futuro) contrarreloj
  | 'drag-drop'; // (futuro) drag & drop

export type LevelKey = '1' | '2' | '3' | '12' | '123';

export type GameStatus = 'idle' | 'playing' | 'finished';

export interface GameState {
  mode: GameMode;
  level: LevelKey;
  questions: HanziEntry[];
  currentIndex: number;
  lives: number; // empieza en 3, se descuenta por error
  correctCount: number;
  streak: number;
  answers: boolean[]; // historial de respuestas
  answered: boolean; // si la pregunta actual ya fue respondida
}
