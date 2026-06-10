import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { getDistractors, shuffle } from '../utils/shuffle';
import type { HanziEntry } from '../types';

/**
 * Lógica reutilizable de una pregunta: entrada actual, opciones múltiples
 * estables y registro de aciertos/errores contra el store.
 *
 * Los componentes de modo se montan con key={currentIndex}, así que las
 * opciones se calculan una sola vez por pregunta (useState initializer).
 */
export function useGameEngine() {
  const question = useGameStore((s) => s.questions[s.currentIndex]);
  const pool = useGameStore((s) => s.questions);
  const answered = useGameStore((s) => s.answered);
  const failedCurrent = useGameStore((s) => s.failedCurrent);
  const awaitingRescue = useGameStore((s) => s.awaitingRescue);
  const lives = useGameStore((s) => s.lives);
  const registerCorrect = useGameStore((s) => s.registerCorrect);
  const registerWrong = useGameStore((s) => s.registerWrong);

  const [options] = useState<HanziEntry[]>(() =>
    question ? shuffle([question, ...getDistractors(question, pool, 3)]) : [],
  );

  const answer = (isCorrect: boolean) => {
    if (isCorrect) registerCorrect();
    else registerWrong();
  };

  return {
    question,
    options,
    answered,
    failedCurrent,
    awaitingRescue,
    lives,
    /** la ronda terminó por quedarse sin vidas (tras rendirse) */
    gameOver: lives <= 0,
    answer,
  };
}
