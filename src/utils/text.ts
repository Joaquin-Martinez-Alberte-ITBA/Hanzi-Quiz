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

/** Palabras vacías del español que no aportan al comparar significados. */
const STOPWORDS = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas',
  'de', 'del', 'al', 'a', 'en', 'y', 'o', 'u', 'que', 'se',
  'su', 'sus', 'con', 'para', 'por', 'lo', 'mas', 'muy', 'algo',
]);

/** Distancia de edición (Levenshtein) con DP de dos filas. */
function editDistance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        prev[j] + 1,
        current[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = current;
  }
  return prev[b.length];
}

/** Iguales o casi: tolera 1 errata en palabras cortas, 2 en largas. */
function similar(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 3 || b.length < 3) return false;
  const tolerance = Math.max(a.length, b.length) >= 6 ? 2 : 1;
  if (Math.abs(a.length - b.length) > tolerance) return false;
  return editDistance(a, b) <= tolerance;
}

/**
 * Quiz de significado: comparación tolerante.
 * Acepta cualquier acepción ("ser, estar" -> "ser" o "estar"), erratas
 * pequeñas ("computdora"), respuestas contenidas en la definición y
 * coincidencia por palabras significativas ignorando artículos
 * ("cepillarse los dientes" -> "dientes", "lavarse los dientes").
 */
export function matchesMeaning(input: string, meaning: string): boolean {
  const answer = normalize(input);
  if (!answer) return false;

  const segments = meaning
    .split(/[,;/()¿?¡!·]/)
    .map(normalize)
    .filter(Boolean);

  // 1) acepción completa igual o casi igual
  if (segments.some((seg) => seg === answer || similar(seg, answer))) {
    return true;
  }

  // 2) contención en ambos sentidos (con mínimos para evitar falsos positivos)
  if (answer.length >= 3 && segments.some((seg) => seg.includes(answer))) {
    return true;
  }
  if (segments.some((seg) => seg.length >= 4 && answer.includes(seg))) {
    return true;
  }

  // 3) por palabras: alguna palabra significativa coincide (con erratas)
  const significant = (words: string[]) =>
    words.filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  const meaningWords = significant(segments.flatMap((s) => s.split(' ')));
  const answerWords = significant(answer.split(' '));
  return answerWords.some((aw) => meaningWords.some((mw) => similar(aw, mw)));
}

/**
 * Quiz de pinyin: comparación SIN tonos. Se ignoran tildes/diacríticos,
 * mayúsculas, espacios, apóstrofes y guiones; "v" vale como "ü"
 * (nǚ -> "nu" o "nv") y se toleran números de tono ("wo3" -> "wo").
 */
export function matchesPinyin(input: string, pinyin: string): boolean {
  const clean = (text: string) =>
    text
      .normalize('NFD')
      .replace(COMBINING_MARKS, '')
      .toLowerCase()
      .replace(/['’\s\-·.0-9]/g, '')
      .replace(/v/g, 'u');
  const answer = clean(input);
  return answer.length > 0 && answer === clean(pinyin);
}
