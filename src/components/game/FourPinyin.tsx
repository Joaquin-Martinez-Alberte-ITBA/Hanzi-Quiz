import { MultipleChoice } from './MultipleChoice';
import { HanziCard } from '../ui/HanziCard';
import { useGameEngine } from '../../hooks/useGameEngine';

/** Modo: ves el carácter, elegís pinyin + significado. */
export const FourPinyin = () => {
  const { question } = useGameEngine();
  if (!question) return null;

  return (
    <MultipleChoice
      prompt={<HanziCard main={question.hanzi} />}
      renderOption={(entry) => (
        <span className="flex flex-col gap-1">
          <span className="text-xl font-semibold">{entry.pinyin}</span>
          <span className="text-sm text-neutral-500 dark:text-neutral-400">
            {entry.meaning}
          </span>
        </span>
      )}
    />
  );
};
