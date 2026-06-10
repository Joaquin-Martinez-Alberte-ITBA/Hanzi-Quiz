import { useState, type FormEvent, type ReactNode } from 'react';
import { useGameEngine } from '../../hooks/useGameEngine';
import type { HanziEntry } from '../../types';

interface TextQuizProps {
  prompt: ReactNode;
  placeholder: string;
  hint?: string;
  check: (input: string, entry: HanziEntry) => boolean;
  /** respuesta correcta a mostrar al resolver la pregunta */
  reveal: (entry: HanziEntry) => string;
}

/**
 * Base de los modos de escritura. Si la respuesta es incorrecta, el campo
 * se limpia y se puede reintentar mientras queden vidas; al agotarse se
 * revela la respuesta correcta.
 */
export const TextQuiz = ({ prompt, placeholder, hint, check, reveal }: TextQuizProps) => {
  const { question, answered, failedCurrent, awaitingRescue, answer, gameOver } =
    useGameEngine();
  const [value, setValue] = useState('');
  const [shaking, setShaking] = useState(false);

  if (!question) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (answered || awaitingRescue || !value.trim()) return;
    if (check(value, question)) {
      answer(true);
    } else {
      answer(false);
      setValue('');
      setShaking(true);
      window.setTimeout(() => setShaking(false), 400);
    }
  };

  // answered && gameOver => se reveló por falta de vidas; si no, acertó.
  const solvedIt = answered && !gameOver;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center gap-8">
      {prompt}
      <div className="flex w-full max-w-sm flex-col gap-3">
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          disabled={answered || awaitingRescue}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className={`w-full rounded-2xl border-2 bg-ink-800 px-4 py-3 text-center text-lg font-bold text-paper outline-none transition-colors placeholder:font-semibold placeholder:text-paper/30 focus:border-gold disabled:opacity-50 ${
            shaking ? 'animate-shake border-crimson' : 'border-ink-600'
          }`}
        />
        {!answered && (
          <button
            type="submit"
            disabled={!value.trim() || awaitingRescue}
            className="btn-3d w-full bg-crimson px-4 py-3 text-white shadow-btn-crimson"
          >
            Comprobar
          </button>
        )}
      </div>

      {!answered && failedCurrent && !awaitingRescue && (
        <p className="text-sm font-extrabold text-crimson">
          Incorrecto, probá otra vez.
        </p>
      )}
      {solvedIt && (
        <p className="animate-pop text-sm font-extrabold text-jade">
          ¡Correcto! {reveal(question)}
        </p>
      )}
      {answered && gameOver && (
        <p className="text-center text-sm font-extrabold text-crimson">
          Te quedaste sin vidas. La respuesta era: {reveal(question)}
        </p>
      )}
      {hint && !answered && (
        <p className="text-xs font-semibold text-paper/40">{hint}</p>
      )}
    </form>
  );
};
