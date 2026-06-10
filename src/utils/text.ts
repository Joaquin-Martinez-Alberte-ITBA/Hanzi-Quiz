// Rango Unicode de diacríticos combinantes (U+0300–U+036F).
const COMBINING_MARKS = new RegExp('[\\u0300-\\u036f]', 'g');

/** Quita tildes/diacríticos, pasa a minúsculas y recorta espacios. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Quiz fácil: compara contra cada acepción del significado
 * ("ser, estar" acepta "ser" o "estar") y admite coincidencia parcial
 * para respuestas de 3+ letras ("clasificador" vale para
 * "clasificador para libros").
 */
export function matchesMeaning(input: string, meaning: string): boolean {
  const answer = normalize(input);
  if (!answer) return false;

  const segments = meaning
    .split(/[,;/()¿?¡!]/)
    .map(normalize)
    .filter(Boolean);

  if (segments.some((segment) => segment === answer)) return true;
  return segments.some(
    (segment) => answer.length >= 3 && segment.includes(answer),
  );
}

/**
 * Quiz difícil: comparación exacta del pinyin incluyendo tonos.
 * Solo se toleran diferencias de mayúsculas, espacios y apóstrofes
 * ("nǚ'ér" ≡ "nǚ ér" ≡ "nǚér").
 */
export function matchesPinyin(input: string, pinyin: string): boolean {
  const clean = (text: string) => text.toLowerCase().replace(/['’\s]/g, '');
  const answer = clean(input);
  return answer.length > 0 && answer === clean(pinyin);
}
