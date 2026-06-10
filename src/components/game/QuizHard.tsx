import { TextQuiz } from './TextQuiz';
import { HanziCard } from '../ui/HanziCard';
import { useGameEngine } from '../../hooks/useGameEngine';
import { matchesMeaning } from '../../utils/text';

/** Quiz difícil: ves el carácter (con pinyin), escribís el significado en español. */
export const QuizHard = () => {
  const { question } = useGameEngine();
  if (!question) return null;

  return (
    <TextQuiz
      prompt={<HanziCard main={question.hanzi} sub={question.pinyin} />}
      placeholder="Significado en español…"
      hint="Valen sinónimos de la definición y pequeñas erratas, sin tildes."
      check={(input, entry) => matchesMeaning(input, entry.meaning)}
      reveal={(entry) => entry.meaning}
    />
  );
};
