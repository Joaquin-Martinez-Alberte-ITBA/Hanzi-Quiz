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
      <header className="text-center">
        {levelJustCompleted && (
          <p className="mb-2 rounded-2xl bg-correct/10 px-4 py-3 text-sm font-semibold text-correct">
            🎉 ¡Nivel completado! Podés seguir jugándolo para repasar.
          </p>
        )}
        {gameOver && (
          <p className="mb-2 text-sm font-medium text-wrong">
            Te quedaste sin vidas 💔
          </p>
        )}
        <p className="text-6xl font-bold">{percent}%</p>
        <p className="mt-2 text-lg font-medium">{resultMessage(percent)}</p>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          {correctCount} de {total} respondidas sin errores
        </p>
        <p className="mt-3 text-sm font-medium">
          ⭐ +{pointsRound} puntos
          <span className="ml-2 text-neutral-400 dark:text-neutral-600">
            · total {points.toLocaleString('es')}
          </span>
        </p>
        {bestStreak >= 3 && (
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            🔥 Mejor racha: {bestStreak}
          </p>
        )}
      </header>

      <AdSlot position="results" />

      {mistakes.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            Para repasar ({mistakes.length})
          </h2>
          <ul className="divide-y divide-neutral-100 overflow-hidden rounded-2xl border-2 border-neutral-200 dark:divide-neutral-900 dark:border-neutral-800">
            {mistakes.map((entry) => (
              <li
                key={entry.hanzi}
                className="flex items-center gap-4 px-4 py-3"
              >
                <span lang="zh-Hans" className="font-hanzi text-3xl">
                  {entry.hanzi}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium">{entry.pinyin}</span>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    {entry.meaning}
                  </span>
                </span>
                <span className="ml-auto rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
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
          className="w-full rounded-2xl bg-neutral-900 px-4 py-3 font-medium text-white transition-transform active:scale-[0.98] dark:bg-neutral-100 dark:text-neutral-900"
        >
          Jugar de nuevo
        </button>
        <button
          type="button"
          onClick={() => navigate(`/level/${level}`)}
          className="w-full rounded-2xl border-2 border-neutral-200 px-4 py-3 font-medium transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
        >
          Volver al nivel
        </button>
      </footer>
    </div>
  );
};
