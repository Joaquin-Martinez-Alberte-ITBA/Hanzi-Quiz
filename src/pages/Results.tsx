import { Navigate, useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { AdSlot } from '../components/ui/AdSlot';

function resultMessage(percent: number): string {
  if (percent >= 90) return '¡Excelente! 太棒了';
  if (percent >= 70) return '¡Muy bien! 很好';
  if (percent >= 50) return 'Bien, pero podés mejorar';
  return 'Seguí practicando 加油';
}

export const Results = () => {
  const navigate = useNavigate();
  const status = useGameStore((s) => s.status);
  const mode = useGameStore((s) => s.mode);
  const level = useGameStore((s) => s.level);
  const answers = useGameStore((s) => s.answers);
  const correctCount = useGameStore((s) => s.correctCount);
  const bestStreak = useGameStore((s) => s.bestStreak);
  const lives = useGameStore((s) => s.lives);
  const pointsRound = useGameStore((s) => s.pointsRound);
  const levelJustCompleted = useGameStore((s) => s.levelJustCompleted);
  const mistakes = useGameStore((s) => s.mistakes);
  const startGame = useGameStore((s) => s.startGame);
  const points = useProgressStore((s) => s.points);

  if (status !== 'finished') return <Navigate to="/" replace />;

  const total = answers.length;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const gameOver = lives <= 0;

  const playAgain = () => {
    startGame(mode, level);
    navigate('/game');
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 px-4 py-10">
      <header className="animate-rise text-center">
        {levelJustCompleted && (
          <p className="mb-4 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 font-extrabold text-gold-pale">
            🎉 ¡Nivel completado! Podés seguir jugándolo para repasar.
          </p>
        )}
        {gameOver && (
          <p className="mb-2 text-sm font-extrabold text-crimson">
            Te quedaste sin vidas 💔
          </p>
        )}
        <p className="bg-gradient-to-b from-gold-pale to-gold bg-clip-text text-7xl font-black text-transparent">
          {percent}%
        </p>
        <p className="mt-2 text-xl font-extrabold">{resultMessage(percent)}</p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="pill bg-ink-800 text-paper/70">
            {correctCount} / {total} sin errores
          </span>
          <span className="pill bg-gold/10 text-gold-pale">
            ⭐ +{pointsRound} · total {points.toLocaleString('es')}
          </span>
          {bestStreak >= 3 && (
            <span className="pill bg-crimson/15 text-crimson">
              🔥 racha ×{bestStreak}
            </span>
          )}
        </div>
      </header>

      <AdSlot position="results" />

      {mistakes.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-paper/40">
            Para repasar ({mistakes.length})
          </h2>
          <ul className="flex flex-col gap-2">
            {mistakes.map((entry) => (
              <li
                key={entry.hanzi}
                className="flex items-center gap-4 rounded-2xl border border-ink-600 bg-ink-800 px-4 py-3"
              >
                <span
                  lang="zh-Hans"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-paper font-hanzi text-2xl font-bold text-paper-ink"
                >
                  {entry.hanzi}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-extrabold">{entry.pinyin}</span>
                  <span className="text-sm font-semibold text-paper/50">
                    {entry.meaning}
                  </span>
                </span>
                <span className="pill ml-auto shrink-0 bg-ink-700 text-xs text-paper-dim">
                  HSK {entry.level}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-auto flex flex-col gap-3">
        <button
          type="button"
          onClick={playAgain}
          className="btn-3d w-full bg-crimson px-4 py-4 text-lg text-white shadow-btn-crimson"
        >
          Jugar de nuevo
        </button>
        <button
          type="button"
          onClick={() => navigate(`/level/${level}`)}
          className="btn-3d w-full border-2 border-ink-600 bg-ink-800 px-4 py-3 text-paper shadow-btn-ink"
        >
          Volver al nivel
        </button>
      </footer>
    </div>
  );
};
