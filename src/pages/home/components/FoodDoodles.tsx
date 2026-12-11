/**
 * Decorative food-inspired shapes for the Home hero.
 *
 * Uses only approved tokens: the warm `food-accent` is decorative (never a
 * safety or ingredient status) and the green is the brand tint. Everything
 * here is `aria-hidden` and non-interactive.
 */
export const FoodDoodles = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft warm and green glows behind the illustration */}
      <span className="absolute -right-16 -top-20 h-56 w-56 rounded-pill bg-food-accent/20 blur-3xl" />
      <span className="absolute -bottom-24 -left-20 h-56 w-56 rounded-pill bg-primary/10 blur-3xl" />

      {/* Citrus slice, tucked into the top-right corner */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="absolute -right-5 top-2 h-28 w-28 text-food-accent/35 sm:h-32 sm:w-32"
      >
        <circle cx="60" cy="60" r="52" />
        <circle cx="60" cy="60" r="40" strokeDasharray="3 6" />
        <path
          strokeLinecap="round"
          d="M74 60h26M67 72l13 23M53 72 40 95M46 60H20M53 48 40 25M67 48l13-23"
        />
      </svg>

      {/* Scattered grain dots near the header */}
      <svg
        viewBox="0 0 60 40"
        fill="currentColor"
        className="absolute left-5 top-4 h-8 w-14 text-food-accent/40"
      >
        <circle cx="8" cy="10" r="2" />
        <circle cx="22" cy="22" r="1.5" />
        <circle cx="36" cy="8" r="2.5" />
        <circle cx="50" cy="20" r="1.5" />
      </svg>
    </div>
  );
};
