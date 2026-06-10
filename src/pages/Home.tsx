import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { getPool } from '../data';
import { AdSlot } from '../components/ui/AdSlot';
import { PointsBadge } from '../components/ui/PointsBadge';
import type { LevelKey } from '../types';

const LEVEL_TILES: { key: LevelKey; label: string; sub: string; wide?: boolean }[] = [
  { key: '1', label: 'HSK 1', sub: 'Básico' },
  { key: '2', label: 'HSK 2', sub: 'Elemental' },
  { key: '3', label: 'HSK 3', sub: 'Intermedio' },
  { key: '12', label: 'HSK 1-2', sub: 'Combinado' },
  { key: '123', label: 'HSK 1-3', sub: 'Todo el mazo', wide: true },
];

export const Home = () => {
  const navigate = useNavigate();
  const completedLevels = useProgressStore((s) => s.completedLevels);
  const activeLevel = useGameStore((s) => (s.status === 'playing' ? s.level : null));
  const answersCount = useGameStore((s) => s.answers.length);
  const questionsCount = useGameStore((s) => s.questions.length);

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 px-4 py-8">
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">
            <span lang="zh-Hans" className="font-hanzi text-wrong">
              汉字
            </span>{' '}
            Hanzi Quiz
          </h1>
          <p className="mt-1 text-neutral-500 dark:text-neutral-400">
            Aprendé caracteres chinos jugando
          </p>
        </div>
        <PointsBadge />
      </header>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Niveles
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {LEVEL_TILES.map(({ key, label, sub, wide }) => {
            const total = getPool(key).length;
            const completed = completedLevels[key] === true;
            const isActive = activeLevel === key;
            const activePercent =
              isActive && questionsCount > 0
                ? (answersCount / questionsCount) * 100
                : 0;

            return (
              <button
                key={key}
                type="button"
                onClick={() => navigate(`/level/${key}`)}
                className={`flex flex-col justify-between rounded-3xl border-2 border-neutral-200 p-4 text-left transition-colors hover:border-neutral-400 active:scale-[0.99] dark:border-neutral-800 dark:hover:border-neutral-600 ${
                  wide ? 'col-span-2' : 'aspect-square'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div>
                    <span className="block text-xl font-bold">{label}</span>
                    <span className="block text-sm text-neutral-500 dark:text-neutral-400">
                      {sub}
                    </span>
                  </div>
                  {completed ? (
                    <span className="rounded-full bg-correct/10 px-2 py-0.5 text-xs font-semibold text-correct">
                      ✓ Completado
                    </span>
                  ) : (
                    isActive && (
                      <span className="rounded-full bg-wrong/10 px-2 py-0.5 text-xs font-semibold text-wrong">
                        ● En curso
                      </span>
                    )
                  )}
                </div>

                <div className={`w-full ${wide ? 'mt-4' : ''}`}>
                  <span className="block text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    {total} caracteres
                  </span>
                  {isActive && (
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
                      <div
                        className="h-full rounded-full bg-correct transition-[width]"
                        style={{ width: `${activePercent}%` }}
                      />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <AdSlot position="bottom" />

      <footer className="mt-auto text-center text-xs text-neutral-400 dark:text-neutral-600">
        Sumá ⭐ respondiendo bien y usalos para conseguir vidas extra
      </footer>
    </div>
  );
};
