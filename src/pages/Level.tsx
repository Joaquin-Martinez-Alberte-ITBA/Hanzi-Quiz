import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { getPool } from '../data';
import { LEVEL_INFO, MODE_INFO } from '../config';
import { AdSlot } from '../components/ui/AdSlot';
import { PointsBadge } from '../components/ui/PointsBadge';
import type { GameMode, LevelKey } from '../types';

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

  const info = LEVEL_INFO.find((l) => l.key === levelKey);
  if (!info) return <Navigate to="/" replace />;
  const level = info.key as LevelKey;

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
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-600 bg-ink-800 font-extrabold text-paper-dim transition hover:brightness-125"
        >
          ←
        </button>
        <span
          aria-hidden="true"
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border bg-gradient-to-br font-brush text-2xl ${info.tileClass} ${info.charClass}`}
        >
          {info.char}
        </span>
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 text-2xl font-black leading-tight">
            {info.label}
            {completed && (
              <span className="pill bg-gold text-xs text-ink-950">✓ Completado</span>
            )}
          </h1>
          <p className="text-sm font-semibold text-paper/50">
            {info.sub} · {total} caracteres
          </p>
        </div>
        <span className="ml-auto shrink-0">
          <PointsBadge />
        </span>
      </header>

      {hasActiveRound && activeModeInfo && (
        <button
          type="button"
          onClick={() => navigate('/game')}
          className="btn-3d flex w-full items-center justify-between bg-jade px-5 py-4 text-left text-white shadow-btn-jade"
        >
          <span>
            <span className="block font-black">▶ Continuar partida</span>
            <span className="block text-sm font-semibold text-white/80">
              {activeModeInfo.title} · pregunta {Math.min(answersCount + 1, questionsCount)} de{' '}
              {questionsCount} · {lives} {lives === 1 ? 'vida' : 'vidas'}
            </span>
          </span>
          <span aria-hidden="true" className="text-2xl font-black">
            →
          </span>
        </button>
      )}

      <section>
        <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-paper/40">
          Modo de juego
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MODE_INFO.map(({ key, icon, title, description, enabled, iconClass }) => (
            <button
              key={key}
              type="button"
              disabled={!enabled}
              onClick={() => handleStart(key)}
              className="btn-3d flex items-center gap-4 border border-ink-600 bg-ink-800 px-4 py-4 text-left shadow-btn-ink hover:brightness-110 disabled:opacity-50"
            >
              <span
                aria-hidden="true"
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border font-hanzi text-2xl ${iconClass}`}
              >
                {icon}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-extrabold">
                  {title}
                  {hasActiveRound && key === activeMode && (
                    <span className="pill bg-jade/15 text-xs text-jade">en curso</span>
                  )}
                  {!enabled && (
                    <span className="pill bg-gold/15 text-xs text-gold">pronto</span>
                  )}
                </span>
                <span className="block text-sm font-semibold text-paper/50">
                  {description}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <AdSlot position="bottom" />

      <footer className="mt-auto text-center text-xs font-semibold text-paper/40">
        Tu progreso se guarda solo: podés salir de una partida y seguir después
      </footer>
    </div>
  );
};
