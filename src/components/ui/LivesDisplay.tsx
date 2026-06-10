import { INITIAL_LIVES } from '../../config';

interface LivesDisplayProps {
  lives: number;
  max?: number;
}

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

export const LivesDisplay = ({ lives, max = INITIAL_LIVES }: LivesDisplayProps) => (
  <div
    className="flex items-center gap-1"
    role="status"
    aria-label={`${lives} de ${max} vidas`}
  >
    {Array.from({ length: max }, (_, i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="currentColor"
        className={`h-6 w-6 transition-colors duration-300 ${
          i < lives
            ? 'text-crimson drop-shadow-[0_0_6px_rgba(226,72,61,0.55)]'
            : 'text-ink-600'
        }`}
      >
        <path d={HEART_PATH} />
      </svg>
    ))}
  </div>
);
