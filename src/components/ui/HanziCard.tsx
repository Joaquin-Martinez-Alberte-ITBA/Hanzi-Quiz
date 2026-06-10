interface HanziCardProps {
  /** texto principal: el carácter o el pinyin */
  main: string;
  /** texto secundario opcional: pinyin o significado */
  sub?: string;
  /** permite achicar el principal cuando es pinyin en vez de hanzi */
  mainClassName?: string;
}

/** Ficha de papel: el prompt de la pregunta como tarjeta física. */
export const HanziCard = ({ main, sub, mainClassName }: HanziCardProps) => (
  <div className="mx-auto w-full max-w-sm select-none rounded-3xl bg-paper px-6 py-10 text-center text-paper-ink shadow-card-paper">
    <div
      lang="zh-Hans"
      className={`font-hanzi font-bold leading-tight ${mainClassName ?? 'text-7xl sm:text-8xl'}`}
    >
      {main}
    </div>
    {sub && (
      <div className="mt-4 text-lg font-bold text-paper-soft">{sub}</div>
    )}
  </div>
);
