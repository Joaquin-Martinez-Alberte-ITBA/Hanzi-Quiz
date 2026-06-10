import { useState, type ReactNode } from 'react';
import { useGameEngine } from '../../hooks/useGameEngine';
import type { HanziEntry } from '../../types';

interface MultipleChoiceProps {
  prompt: ReactNode;
  renderOption: (entry: HanziEntry) => ReactNode;
}

/**
 * Base de los modos de 4 opciones. El botón incorrecto queda deshabilitado
 * y en rojo; se puede seguir intentando mientras haya vidas. El correcto se
 * marca en verde al acertar o se revela al agotarse las vidas.
 */
export const MultipleChoice = ({ prompt, renderOption }: MultipleChoiceProps) => {
  const { question, options, answered, awaitingRescue, answer, gameOver } =
    useGameEngine();
  const [wrongPicks, setWrongPicks] = useState<ReadonlySet<string>>(new Set());

  if (!question) return null;

  const handlePick = (option: HanziEntry) => {
    if (answered || awaitingRescue || wrongPicks.has(option.hanzi)) return;
    const isCorrect = option.hanzi === question.hanzi;
    if (!isCorrect) {
      setWrongPicks((prev) => new Set(prev).add(option.hanzi));
    }
    answer(isCorrect);
  };

  const optionClass = (option: HanziEntry) => {
    const base =
      'flex min-h-[5.5rem] items-center justify-center rounded-2xl border-2 px-3 py-4 text-center transition-colors';
    if (answered && option.hanzi === question.hanzi) {
      return `${base} border-correct bg-correct/10 text-correct`;
    }
    if (wrongPicks.has(option.hanzi)) {
      return `${base} border-wrong bg-wrong/10 text-wrong opacity-70`;
    }
    if (answered) {
      return `${base} border-neutral-200 opacity-40 dark:border-neutral-800`;
    }
    return `${base} border-neutral-200 hover:border-neutral-400 active:scale-[0.98] dark:border-neutral-800 dark:hover:border-neutral-600`;
  };

  return (
    <div className="flex flex-col gap-8">
      {prompt}
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <button
            key={option.hanzi}
            type="button"
            disabled={answered || wrongPicks.has(option.hanzi)}
            onClick={() => handlePick(option)}
            className={optionClass(option)}
          >
            {renderOption(option)}
          </button>
        ))}
      </div>
      {answered && gameOver && (
        <p className="text-center text-sm font-medium text-wrong">
          Te quedaste sin vidas. La respuesta correcta era{' '}
          <span lang="zh-Hans" className="font-hanzi">
            {question.hanzi}
          </span>{' '}
          ({question.pinyin}).
        </p>
      )}
    </div>
  );
};
