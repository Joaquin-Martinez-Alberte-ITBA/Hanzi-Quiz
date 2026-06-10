import type { ComponentType } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { LivesDisplay } from '../components/ui/LivesDisplay';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AdSlot } from '../components/ui/AdSlot';
import { FourHanzi } from '../components/game/FourHanzi';
import { FourPinyin } from '../components/game/FourPinyin';
import { QuizEasy } from '../components/game/QuizEasy';
import { QuizHard } from '../components/game/QuizHard';
import { TimeAttack } from '../components/game/TimeAttack';
import { DragDrop } from '../components/game/DragDrop';
import { RescuePanel } from '../components/game/RescuePanel';
import type { GameMode } from '../types';

const MODE_COMPONENTS: Record<GameMode, ComponentType> = {
  'four-hanzi': FourHanzi,
  'four-pinyin': FourPinyin,
  'quiz-easy': QuizEasy,
  'quiz-hard': QuizHard,
  'time-attack': TimeAttack,
  'drag-drop': DragDrop,
};

export const Game = () => {
  const navigate = useNavigate();
  const status = useGameStore((s) => s.status);
  const mode = useGameStore((s) => s.mode);
  const level = useGameStore((s) => s.level);
  const questions = useGameStore((s) => s.questions);
  const currentIndex = useGameStore((s) => s.currentIndex);
  const lives = useGameStore((s) => s.lives);
  const streak = useGameStore((s) => s.streak);
  const pointsRound = useGameStore((s) => s.pointsRound);
  const answered = useGameStore((s) => s.answered);
  const awaitingRescue = useGameStore((s) => s.awaitingRescue);
  const nextQuestion = useGameStore((s) => s.nextQuestion);

  if (status === 'idle') return <Navigate to="/" replace />;
  if (status === 'finished') return <Navigate to="/results" replace />;

  const ModeComponent = MODE_COMPONENTS[mode];
  const total = questions.length;
  const isLast = currentIndex + 1 >= total;
  const gameOver = lives <= 0;
  const showAd = currentIndex > 0 && currentIndex % 10 === 0;

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-4 py-4">
      <header className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate(`/level/${level}`)}
          aria-label="Salir (tu progreso se guarda)"
          title="Salir — tu progreso se guarda"
          className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-900 dark:hover:text-neutral-300"
        >
          ✕
        </button>
        <ProgressBar value={currentIndex + (answered ? 1 : 0)} total={total} />
        <LivesDisplay lives={lives} />
      </header>

      <div className="mt-2 flex items-center justify-between px-1 text-sm text-neutral-500 dark:text-neutral-400">
        <span>
          {currentIndex + 1} / {total}
        </span>
        <span className="flex items-center gap-3">
          {streak >= 3 && <span>🔥 ×{streak}</span>}
          <span>⭐ +{pointsRound}</span>
        </span>
      </div>

      {showAd && <AdSlot position="between-questions" className="my-2" />}

      <main className="flex flex-1 flex-col justify-center py-8">
        <ModeComponent key={currentIndex} />
      </main>

      <footer className="flex min-h-16 items-center justify-center pb-4">
        {answered && (
          <button
            type="button"
            autoFocus
            onClick={nextQuestion}
            className="w-full max-w-sm rounded-2xl bg-neutral-900 px-4 py-3 font-medium text-white transition-transform active:scale-[0.98] dark:bg-neutral-100 dark:text-neutral-900"
          >
            {gameOver || isLast ? 'Ver resultados' : 'Siguiente'}
          </button>
        )}
      </footer>

      {awaitingRescue && <RescuePanel />}
    </div>
  );
};
