import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { getPool } from '../data';
import { AdSlot } from '../components/ui/AdSlot';
import type { GameMode, LevelKey } from '../types';

const LEVELS: { key: LevelKey; label: string }[] = [
  { key: '1', label: 'HSK 1' },
  { key: '2', label: 'HSK 2' },
  { key: '3', label: 'HSK 3' },
  { key: '12', label: 'HSK 1-2' },
  { key: '123', label: 'HSK 1-3' },
];

const MODES: {
  key: GameMode;
  icon: string;
  title: string;
  description: string;
  enabled: boolean;
}[] = [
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

export const Home = () => {
  const navigate = useNavigate();
  const startGame = useGameStore((s) => s.startGame);
  const [level, setLevel] = useState<LevelKey>('1');

  const handleStart = (mode: GameMode) => {
    startGame(mode, level);
    navigate('/game');
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 px-4 py-10">
      <header className="text-center">
        <h1 className="text-4xl font-bold">
          <span lang="zh-Hans" className="font-hanzi text-wrong">
            汉字
          </span>{' '}
          Hanzi Quiz
        </h1>
        <p className="mt-2 text-neutral-500 dark:text-neutral-400">
          Aprendé caracteres chinos jugando
        </p>
      </header>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Nivel
        </h2>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setLevel(key)}
              className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition-colors ${
                level === key
                  ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                  : 'border-neutral-200 hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600'
              }`}
            >
              {label}
              <span className="ml-1.5 opacity-60">
                {getPool(key).length}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Modo de juego
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MODES.map(({ key, icon, title, description, enabled }) => (
            <button
              key={key}
              type="button"
              disabled={!enabled}
              onClick={() => handleStart(key)}
              className={`flex items-center gap-4 rounded-2xl border-2 border-neutral-200 px-4 py-4 text-left transition-colors dark:border-neutral-800 ${
                enabled
                  ? 'hover:border-neutral-400 active:scale-[0.99] dark:hover:border-neutral-600'
                  : 'cursor-not-allowed opacity-50'
              }`}
            >
              <span className="font-hanzi text-3xl" aria-hidden="true">
                {icon}
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-neutral-500 dark:text-neutral-400">
                  {description}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <AdSlot position="bottom" />

      <footer className="mt-auto text-center text-xs text-neutral-400 dark:text-neutral-600">
        3 vidas por ronda · {getPool(level).length} preguntas en este nivel
      </footer>
    </div>
  );
};
