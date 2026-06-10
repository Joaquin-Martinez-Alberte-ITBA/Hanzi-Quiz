import { useState, type ReactNode } from 'react';
import { useGameEngine } from '../../hooks/useGameEngine';
import type { HanziEntry } from '../../types';

interface MultipleChoiceProps {
  prompt: ReactNode;
  renderOption: (entry: HanziEntry) => ReactNode;
}

/**
 * Base de los modos de 4 opciones. El botón incorrecto queda hundido y en
 * rojo; se puede seguir intentando mientras haya vidas. El correcto se
 * marca en jade al acertar o se revela al agotarse las vidas.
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
      'btn-3d flex min-h-[5.5rem] items-center justify-center px-3 py-4 text-center';
    if (answered && option.hanzi === question.hanzi) {
      return `${base} animate-pop bg-jade text-white shadow-btn-jade`;
    }
    if (wrongPicks.has(option.hanzi)) {
      return `${base} translate-y-[5px] bg-crimson-deep text-paper/50 shadow-none`;
    }
    if (answered) {
      return `${base} pointer-events-none bg-ink-800 text-paper/30 shadow-none`;
    }
    return `${base} border border-ink-500/50 bg-ink-700 text-paper shadow-btn-ink hover:brightness-110`;
  };

  return (
    <div className="flex flex-col gap-8">
      {prompt}
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <button
            key={option.hanzi}
            type="button"
            aria-disabled={answered || wrongPicks.has(option.hanzi)}
            onClick={() => handlePick(option)}
            className={optionClass(option)}
          >
            {renderOption(option)}
          </button>
        ))}
      </div>
      {answered && gameOver && (
        <p className="text-center text-sm font-extrabold text-crimson">
          Te quedaste sin vidas. La respuesta correcta era{' '}
          <span lang="zh-Hans" className="font-hanzi text-base">
            {question.hanzi}
          </span>{' '}
          ({question.pinyin}).
        </p>
      )}
    </div>
  );
};
