import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { getPool } from '../data';
import { LEVEL_INFO } from '../config';
import { AdSlot } from '../components/ui/AdSlot';
import { PointsBadge } from '../components/ui/PointsBadge';

export const Home = () => {
  const navigate = useNavigate();
  const completedLevels = useProgressStore((s) => s.completedLevels);
  const activeLevel = useGameStore((s) => (s.status === 'playing' ? s.level : null));
  const answersCount = useGameStore((s) => s.answers.length);
  const questionsCount = useGameStore((s) => s.questions.length);

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col gap-8 px-4 py-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-crimson to-crimson-dark font-brush text-3xl text-white shadow-btn-crimson"
          >
            汉
          </span>
          <div>
            <h1 className="text-2xl font-black leading-tight sm:text-3xl">
              Hanzi Quiz
            </h1>
            <p className="text-sm font-semibold text-paper/50">
              Aprendé caracteres chinos jugando
            </p>
          </div>
        </div>
        <PointsBadge />
      </header>

      <section>
        <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-paper/40">
          Niveles
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {LEVEL_INFO.map(({ key, label, sub, char, tileClass, charClass, wide }) => {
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
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-br p-4 text-left transition-all duration-100 hover:brightness-110 active:scale-[0.98] ${tileClass} ${
                  wide ? 'col-span-2 min-h-28' : 'aspect-square'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-7 -right-3 select-none font-brush text-[7.5rem] leading-none opacity-25 ${charClass}`}
                >
                  {char}
                </span>

                <div className="relative z-10 flex w-full items-start justify-between gap-2">
                  <div>
                    <span className="block text-xl font-black">{label}</span>
                    <span className="block text-sm font-bold text-paper/60">
                      {sub}
                    </span>
                  </div>
                  {completed ? (
                    <span className="pill bg-gold text-xs text-ink-950">✓</span>
                  ) : (
                    isActive && (
                      <span className="pill bg-crimson text-xs text-white">●</span>
                    )
                  )}
                </div>

                <div className="relative z-10 w-full">
                  <span className="block text-sm font-extrabold text-paper/70">
                    {total} caracteres
                  </span>
                  {isActive && (
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/30">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-pale transition-[width]"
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

      <footer className="mt-auto text-center text-xs font-semibold text-paper/40">
        Sumá ⭐ respondiendo bien y usalos para conseguir vidas extra
      </footer>
    </div>
  );
};
