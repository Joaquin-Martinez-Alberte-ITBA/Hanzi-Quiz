interface HanziCardProps {
  /** texto principal: el carácter o el pinyin */
  main: string;
  /** texto secundario opcional: pinyin o significado */
  sub?: string;
  /** permite achicar el principal cuando es pinyin en vez de hanzi */
  mainClassName?: string;
}

export const HanziCard = ({ main, sub, mainClassName }: HanziCardProps) => (
  <div className="select-none text-center">
    <div
      lang="zh-Hans"
      className={`font-hanzi leading-tight ${mainClassName ?? 'text-7xl sm:text-8xl'}`}
    >
      {main}
    </div>
    {sub && (
      <div className="mt-3 text-lg text-neutral-500 dark:text-neutral-400">
        {sub}
      </div>
    )}
  </div>
);
