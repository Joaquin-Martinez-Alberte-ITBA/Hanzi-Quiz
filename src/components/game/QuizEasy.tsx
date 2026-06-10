import { TextQuiz } from './TextQuiz';
import { HanziCard } from '../ui/HanziCard';
import { useGameEngine } from '../../hooks/useGameEngine';
import { matchesMeaning } from '../../utils/text';

/** Modo: ves el carácter (con pinyin), escribís el significado en español. */
export const QuizEasy = () => {
  const { question } = useGameEngine();
  if (!question) return null;

  return (
    <TextQuiz
      prompt={<HanziCard main={question.hanzi} sub={question.pinyin} />}
      placeholder="Significado en español…"
      hint="No hace falta escribir tildes."
      check={(input, entry) => matchesMeaning(input, entry.meaning)}
      reveal={(entry) => entry.meaning}
    />
  );
};
