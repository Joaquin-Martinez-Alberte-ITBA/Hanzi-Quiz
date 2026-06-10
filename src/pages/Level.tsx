import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { getPool } from '../data';
import { MODE_INFO } from '../config';
import { AdSlot } from '../components/ui/AdSlot';
import { PointsBadge } from '../components/ui/PointsBadge';
import type { GameMode, LevelKey } from '../types';

const VALID_LEVELS: LevelKey[] = ['1', '2', '3', '12', '123'];

const LEVEL_LABELS: Record<LevelKey, string> = {
  '1': 'HSK 1',
  '2': 'HSK 2',
  '3': 'HSK 3',
  '12': 'HSK 1-2',
  '123': 'HSK 1-3',
};

export const Level = () => {
  const navigate = useNavigate();
  const { levelKey } = useParams();
  const completedLevels = useProgressStore((s) => s.completedLevels);
  const startGame = useGameStore((s) => s.startGame);
  const status = useGameStore((s) => s.status);
  const activeMode = useGameStore((s) => s.mode);
  const activeLevel = useGameStore((s) => s.level);
  const answersCount = useGameStore((s) => s.answers.length);
  const questionsCount = useGameStore((s) => s.questions.length);
  const lives = useGameStore((s) => s.lives);

  if (!VALID_LEVELS.includes(levelKey as LevelKey)) {
    return <Navigate to="/" replace />;
  }
  const level = levelKey as LevelKey;

  const total = getPool(level).length;
  const completed = completedLevels[level] === true;
  const hasActiveRound = status === 'playing' && activeLevel === level;
  const activeModeInfo = MODE_INFO.find((m) => m.key === activeMode);

  const handleStart = (mode: GameMode) => {
    if (hasActiveRound && mode === activeMode) {
      // misma partida guardada: se retoma sin reiniciar
      navigate('/game');
      return;
    }
    if (
      status === 'playing' &&
      !window.confirm('Tenés una partida en curso que se va a descartar. ¿Empezar una nueva?')
    ) {
      return;
    }
    startGame(mode, level);
    navigate('/game');
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 px-4 py-8">
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Volver al inicio"
          className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-900 dark:hover:text-neutral-300"
        >
          ←
        </button>
        <div>
          <h1 className="text-2xl font-bold">{LEVEL_LABELS[level]}</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {total} caracteres
          </p>
        </div>
        {completed && (
          <span className="rounded-full bg-correct/10 px-2 py-0.5 text-xs font-semibold text-correct">
            ✓ Completado
          </span>
        )}
        <span className="ml-auto">
          <PointsBadge />
        </span>
      </header>

      {hasActiveRound && activeModeInfo && (
        <button
          type="button"
          onClick={() => navigate('/game')}
          className="flex items-center justify-between rounded-3xl border-2 border-correct bg-correct/5 px-4 py-4 text-left transition-transform active:scale-[0.99]"
        >
          <span>
            <span className="block font-semibold text-correct">▶ Continuar partida</span>
            <span className="block text-sm text-neutral-500 dark:text-neutral-400">
              {activeModeInfo.title} · pregunta {Math.min(answersCount + 1, questionsCount)} de{' '}
              {questionsCount} · {lives} {lives === 1 ? 'vida' : 'vidas'}
            </span>
          </span>
          <span aria-hidden="true" className="text-correct">
            →
          </span>
        </button>
      )}

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Modo de juego
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MODE_INFO.map(({ key, icon, title, description, enabled }) => (
            <button
              key={key}
              type="button"
              disabled={!enabled}
              onClick={() => handleStart(key)}
              className={`flex items-center gap-4 rounded-2xl border-2 px-4 py-4 text-left transition-colors ${
                hasActiveRound && key === activeMode
                  ? 'border-correct'
                  : 'border-neutral-200 dark:border-neutral-800'
              } ${
                enabled
                  ? 'hover:border-neutral-400 active:scale-[0.99] dark:hover:border-neutral-600'
                  : 'cursor-not-allowed opacity-50'
              }`}
            >
              <span className="font-hanzi text-3xl" aria-hidden="true">
                {icon}
              </span>
              <span>
                <span className="block font-semibold">
                  {title}
                  {hasActiveRound && key === activeMode && (
                    <span className="ml-2 text-xs font-medium text-correct">en curso</span>
                  )}
                </span>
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
        Tu progreso se guarda solo: podés salir de una partida y seguir después
      </footer>
    </div>
  );
};
