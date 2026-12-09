import { createCn } from "cn/config"

/**
 * Project-wide class-name merge (`cn`), configured for SafeBite's custom
 * design tokens.
 *
 * The default `cn` only knows stock Tailwind scale values, so our custom
 * radius tokens (`rounded-pill`, `rounded-input`, `rounded-card`,
 * `rounded-panel`) were treated as unrelated classes — className radius
 * overrides such as `className="rounded-input"` on Button did not win.
 * Extending the `rounded` group restores standard tailwind-merge
 * semantics: the last radius class in the merged string wins.
 *
 * Shared components import this from `@/lib/utils` (components.json alias).
 */
export const cn = createCn({
  extend: {
    classGroups: {
      rounded: [{ rounded: ["pill", "input", "card", "panel"] }],
    },
  },
})
