import { TextQuiz } from './TextQuiz';
import { HanziCard } from '../ui/HanziCard';
import { useGameEngine } from '../../hooks/useGameEngine';
import { matchesPinyin } from '../../utils/text';

/** Quiz fácil: ves el carácter (con significado), escribís el pinyin sin tonos. */
export const QuizEasy = () => {
  const { question } = useGameEngine();
  if (!question) return null;

  return (
    <TextQuiz
      prompt={<HanziCard main={question.hanzi} sub={question.meaning} />}
      placeholder="Pinyin sin tonos…"
      hint="Sin tonos ni tildes: para nǐ escribí «ni»."
      check={(input, entry) => matchesPinyin(input, entry.pinyin)}
      reveal={(entry) => entry.pinyin}
    />
  );
};
