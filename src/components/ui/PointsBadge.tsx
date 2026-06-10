import { useProgressStore } from '../../store/progressStore';

/** Balance global de puntos (la moneda para comprar vidas extra). */
export const PointsBadge = () => {
  const points = useProgressStore((s) => s.points);
  return (
    <span
      className="pill border border-gold/30 bg-ink-800 text-gold-pale"
      aria-label={`${points} puntos`}
    >
      <span aria-hidden="true">⭐</span>
      {points.toLocaleString('es')}
    </span>
  );
};
