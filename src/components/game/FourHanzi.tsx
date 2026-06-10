import { MultipleChoice } from './MultipleChoice';
import { HanziCard } from '../ui/HanziCard';
import { useGameEngine } from '../../hooks/useGameEngine';

/** Modo: ves pinyin + significado, elegís el carácter. */
export const FourHanzi = () => {
  const { question } = useGameEngine();
  if (!question) return null;

  return (
    <MultipleChoice
      prompt={
        <HanziCard
          main={question.pinyin}
          sub={question.meaning}
          mainClassName="text-5xl font-medium sm:text-6xl"
        />
      }
      renderOption={(entry) => (
        <span lang="zh-Hans" className="font-hanzi text-4xl sm:text-5xl">
          {entry.hanzi}
        </span>
      )}
    />
  );
};
