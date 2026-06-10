interface ProgressBarProps {
  value: number;
  total: number;
}

export const ProgressBar = ({ value, total }: ProgressBarProps) => {
  const percent = total > 0 ? Math.min(100, (value / total) * 100) : 0;
  return (
    <div
      className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div
        className="h-full rounded-full bg-correct transition-[width] duration-300"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};
