/**
 * Punto único de integración de anuncios con recompensa (rewarded ads).
 *
 * Cuando se publique con publicidad, reemplazar la simulación por la red
 * real sin tocar el resto de la app:
 * - App nativa (Capacitor): AdMob rewarded via @capacitor-community/admob
 *   -> RewardAd.prepare() + RewardAd.show(), resolver true si entrega
 *      el evento de recompensa.
 * - Web: H5 Games Ads / AdSense for Games (adBreak de tipo 'reward').
 *
 * Debe resolver `true` solo si el usuario terminó de ver el video.
 */
export async function showRewardedAd(): Promise<boolean> {
  // Simulación para desarrollo: "ver" el video tarda un momento.
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return true;
}
