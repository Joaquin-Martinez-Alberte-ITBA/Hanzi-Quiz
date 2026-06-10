import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';
import { showRewardedAd } from '../../services/ads';
import { LIFE_COST } from '../../config';

/**
 * Aparece al quedarte sin vidas: podés salvarte viendo un video con
 * recompensa o gastando puntos, o terminar la ronda.
 */
export const RescuePanel = () => {
  const points = useProgressStore((s) => s.points);
  const spendPoints = useProgressStore((s) => s.spendPoints);
  const rescue = useGameStore((s) => s.rescue);
  const surrender = useGameStore((s) => s.surrender);
  const [loadingAd, setLoadingAd] = useState(false);

  const watchAd = async () => {
    if (loadingAd) return;
    setLoadingAd(true);
    const rewarded = await showRewardedAd();
    setLoadingAd(false);
    if (rewarded) rescue();
  };

  const buyLife = () => {
    if (spendPoints(LIFE_COST)) rescue();
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Te quedaste sin vidas"
    >
      <div className="animate-rise flex w-full max-w-sm flex-col gap-3 rounded-3xl border border-ink-600 bg-ink-800 p-6 text-center shadow-2xl">
        <span className="animate-heartbeat text-5xl" aria-hidden="true">
          💔
        </span>
        <h2 className="text-2xl font-black">¡Te quedaste sin vidas!</h2>
        <p className="text-sm font-semibold text-paper/60">
          Conseguí una vida extra para seguir la ronda donde estabas.
        </p>

        <button
          type="button"
          onClick={watchAd}
          disabled={loadingAd}
          className="btn-3d bg-jade px-4 py-4 text-white shadow-btn-jade"
        >
          {loadingAd ? 'Cargando video…' : '▶ Ver video · +1 vida'}
        </button>

        <button
          type="button"
          onClick={buyLife}
          disabled={points < LIFE_COST}
          className="btn-3d bg-gold px-4 py-4 text-ink-950 shadow-btn-gold"
        >
          Usar {LIFE_COST} ⭐ · +1 vida
        </button>
        {points < LIFE_COST && (
          <p className="-mt-1 text-xs font-semibold text-paper/40">
            Tenés {points} ⭐ — te faltan {LIFE_COST - points}
          </p>
        )}

        <button
          type="button"
          onClick={surrender}
          className="btn-3d border-2 border-ink-600 bg-transparent px-4 py-3 text-paper/70"
        >
          Terminar ronda
        </button>
      </div>
    </div>
  );
};
