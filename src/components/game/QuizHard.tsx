import { TextQuiz } from './TextQuiz';
import { HanziCard } from '../ui/HanziCard';
import { useGameEngine } from '../../hooks/useGameEngine';
import { matchesPinyin } from '../../utils/text';

/** Modo: ves el carácter (con significado), escribís el pinyin con tonos. */
export const QuizHard = () => {
  const { question } = useGameEngine();
  if (!question) return null;

  return (
    <TextQuiz
      prompt={<HanziCard main={question.hanzi} sub={question.meaning} />}
      placeholder="Pinyin con tonos…"
      hint="Escribí el pinyin con tonos, p. ej. wǒ, hǎo, xièxie."
      check={(input, entry) => matchesPinyin(input, entry.pinyin)}
      reveal={(entry) => entry.pinyin}
    />
  );
};
