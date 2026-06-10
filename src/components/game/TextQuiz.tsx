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
          disabled={answered}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className={`w-full rounded-2xl border-2 bg-transparent px-4 py-3 text-center text-lg outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-500 disabled:opacity-60 dark:placeholder:text-neutral-600 ${
            shaking
              ? 'animate-shake border-wrong'
              : 'border-neutral-200 dark:border-neutral-800'
          }`}
        />
        {!answered && (
          <button
            type="submit"
            disabled={!value.trim()}
            className="rounded-2xl bg-neutral-900 px-4 py-3 font-medium text-white transition-opacity disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900"
          >
            Comprobar
          </button>
        )}
      </div>

      {!answered && failedCurrent && (
        <p className="text-sm font-medium text-wrong">
          Incorrecto, probá otra vez.
        </p>
      )}
      {solvedIt && (
        <p className="text-sm font-medium text-correct">
          ¡Correcto! {reveal(question)}
        </p>
      )}
      {answered && gameOver && (
        <p className="text-center text-sm font-medium text-wrong">
          Te quedaste sin vidas. La respuesta era: {reveal(question)}
        </p>
      )}
      {hint && !answered && (
        <p className="text-xs text-neutral-400 dark:text-neutral-600">{hint}</p>
      )}
    </form>
  );
};
