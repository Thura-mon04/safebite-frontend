# SafeBite Design Documentation

This directory is the approved design source of truth for SafeBite MVP UI work.
Read these documents before implementing or reviewing any interface:

1. [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) — Design System V1, tokens, components,
   responsive behavior, and accessibility.
2. [`SCREEN-SPECIFICATION.md`](./SCREEN-SPECIFICATION.md) — Screen-by-screen UX,
   content, states, and handoff requirements.
3. [`HOME-VISUAL-DIRECTION.md`](./HOME-VISUAL-DIRECTION.md) — Approved Home
   composition, navigation rules, reference rules, and anti-patterns.
4. [`ASSETS.md`](./ASSETS.md) — External image sources, licenses, and usage
   limits.

## Product foundation

SafeBite is a Myanmar-first ingredient-label assistant. The product helps users
understand a food label and compare available information with saved dietary
preferences. AI output is informational only; it is not medical advice and does
not certify that food is safe.

The visual direction is **Fresh & Friendly**: approachable, calm, clear, and
trustworthy without making safety claims through color. Green is a brand color,
not a certification signal. Home uses the approved **Pantry Paper** interpretation
of that direction; see [`HOME-VISUAL-DIRECTION.md`](./HOME-VISUAL-DIRECTION.md).

## MVP boundaries

- One image per scan.
- No accounts and no scan history in MVP.
- Dietary preferences are stored locally with `localStorage`.
- The optional daily/weekly calorie plan and confirmed intake entries are stored
  locally with `localStorage` as part of the approved calorie-tracking flow.
- Missing nutrition values must be shown as `Not available`, never as zero.
- The frontend must never expose a Gemini API key. AI calls belong behind a
  server-side boundary; unresolved API details must not be invented here.

## Ownership

The product/design owner owns design direction, this design system, UX
specifications, and visual QA. The junior developer owns React/Tailwind
implementation, routing, state, analysis services, responsive behavior, and testing.
Implementation must preserve the intent and rules in these documents.
