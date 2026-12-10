import { INGREDIENT_EXAMPLES } from '../content'

export const IngredientStrip = () => {
  return (
    <section
      aria-labelledby="examples-title"
      className="rounded-card border border-border bg-surface px-4 py-4 sm:px-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="examples-title"
          className="text-[14px] font-bold leading-[20px] text-text"
        >
          ဘာကို စစ်ပေးနိုင်မလဲ
        </h2>
        <span className="text-[12px] leading-[18px] text-muted">နမူနာ</span>
      </div>
      <ul
        className="mt-3 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="list"
      >
        {INGREDIENT_EXAMPLES.map((word) => (
          <li
            key={word}
            className="shrink-0 rounded-pill border border-border bg-subtle px-3 py-1.5 text-[13px] leading-[20px] text-text"
            lang="en"
          >
            {word}
          </li>
        ))}
      </ul>
    </section>
  );
}
