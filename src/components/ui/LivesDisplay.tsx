import { INITIAL_LIVES } from '../../store/gameStore';

interface LivesDisplayProps {
  lives: number;
  max?: number;
}

export const LivesDisplay = ({ lives, max = INITIAL_LIVES }: LivesDisplayProps) => (
  <div
    className="flex items-center gap-1.5"
    role="status"
    aria-label={`${lives} de ${max} vidas`}
  >
    {Array.from({ length: max }, (_, i) => (
      <span
        key={i}
        className={`h-3.5 w-3.5 rounded-full transition-colors ${
          i < lives ? 'bg-wrong' : 'bg-neutral-300 dark:bg-neutral-700'
        }`}
      />
    ))}
  </div>
);
