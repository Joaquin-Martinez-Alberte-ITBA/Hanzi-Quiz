import { useProgressStore } from '../../store/progressStore';

/** Balance global de puntos (la moneda para comprar vidas extra). */
export const PointsBadge = () => {
  const points = useProgressStore((s) => s.points);
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold dark:bg-neutral-900"
      aria-label={`${points} puntos`}
    >
      <span aria-hidden="true">⭐</span>
      {points.toLocaleString('es')}
    </span>
  );
};
