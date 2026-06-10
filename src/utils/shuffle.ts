import type { HanziEntry } from '../types';

/** Fisher-Yates: devuelve una copia barajada, no muta el original. */
export function shuffle<T>(array: readonly T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Elige n distractores del pool, evitando colisiones de hanzi, pinyin o
 * significado con la respuesta correcta y entre sí (p. ej. 他/她/它 = "tā").
 */
export function getDistractors(
  correct: HanziEntry,
  pool: HanziEntry[],
  n = 3,
): HanziEntry[] {
  const usedHanzi = new Set([correct.hanzi]);
  const usedPinyin = new Set([correct.pinyin]);
  const usedMeaning = new Set([correct.meaning]);
  const result: HanziEntry[] = [];

  for (const entry of shuffle(pool)) {
    if (result.length >= n) break;
    if (
      usedHanzi.has(entry.hanzi) ||
      usedPinyin.has(entry.pinyin) ||
      usedMeaning.has(entry.meaning)
    ) {
      continue;
    }
    usedHanzi.add(entry.hanzi);
    usedPinyin.add(entry.pinyin);
    usedMeaning.add(entry.meaning);
    result.push(entry);
  }
  return result;
}
