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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Te quedaste sin vidas"
    >
      <div className="flex w-full max-w-sm flex-col gap-3 rounded-3xl bg-white p-6 text-center shadow-xl dark:bg-neutral-900">
        <span className="text-4xl" aria-hidden="true">
          💔
        </span>
        <h2 className="text-xl font-bold">Te quedaste sin vidas</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Conseguí una vida extra para seguir la ronda donde estabas.
        </p>

        <button
          type="button"
          onClick={watchAd}
          disabled={loadingAd}
          className="rounded-2xl bg-correct px-4 py-3 font-medium text-white transition-transform active:scale-[0.98] disabled:opacity-60"
        >
          {loadingAd ? 'Cargando video…' : '▶ Ver video · +1 vida'}
        </button>

        <button
          type="button"
          onClick={buyLife}
          disabled={points < LIFE_COST}
          className="rounded-2xl bg-neutral-900 px-4 py-3 font-medium text-white transition-transform active:scale-[0.98] disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900"
        >
          Usar {LIFE_COST} ⭐ · +1 vida
        </button>
        {points < LIFE_COST && (
          <p className="-mt-1 text-xs text-neutral-400 dark:text-neutral-600">
            Tenés {points} ⭐ — te faltan {LIFE_COST - points}
          </p>
        )}

        <button
          type="button"
          onClick={surrender}
          className="rounded-2xl border-2 border-neutral-200 px-4 py-3 font-medium transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
        >
          Terminar ronda
        </button>
      </div>
    </div>
  );
};
