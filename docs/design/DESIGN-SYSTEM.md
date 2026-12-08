# SafeBite Design System V1

**Status:** Approved for MVP implementation
**Direction:** Fresh & Friendly
**Audience:** Myanmar-first users on mobile devices

## 1. Design principles

- Make the next action obvious and low effort.
- Use warm, calm surfaces and generous breathing room.
- Use Myanmar for interface copy; preserve original foreign ingredient names in
  analysis results and explain them in Myanmar.
- Communicate uncertainty plainly. Never fill gaps with invented ingredients or
  nutrition values.
- Green communicates the SafeBite brand and positive guidance only; it never
  means certified food safety.

## 2. Color tokens

| Token | Value | Use |
|---|---|---|
| Primary Green | `#287A55` | Primary actions, links, focus accents |
| Soft Green | `#EAF5EE` | Selected states, positive supporting surfaces |
| Background | `#FAF9F5` | App/page background |
| Surface | `#FFFFFF` | Cards, dialogs, input backgrounds |
| Text | `#26332C` | Main text and headings |
| Muted | `#66736B` | Supporting text, metadata, instructions |
| Border | `#E5EAE5` | Dividers, card and input borders |
| Subtle | `#F1F3EF` | Secondary surfaces and skeleton backgrounds |

Error, warning, and informational states must remain distinguishable by text,
icon, and layout—not color alone. Do not introduce a new semantic color without
design review. Check contrast for every text/background pairing.

## 3. Typography

Use `Noto Sans Myanmar` first for Myanmar UI copy and `Inter` for Latin text,
numbers, and fallback. Keep original ingredient names readable when mixed with
Myanmar text.

| Role | Size / line height | Weight | Use |
|---|---:|---:|---|
| Display | 32 / 40px | 700 | Hero title, one per screen |
| Heading 1 | 24 / 32px | 700 | Page title |
| Heading 2 | 20 / 28px | 700 | Section title |
| Body large | 18 / 28px | 400–500 | Key explanation and empty state |
| Body | 16 / 26px | 400 | Default UI copy |
| Label | 14 / 20px | 600 | Form labels and controls |
| Caption | 13 / 18px | 400 | Metadata and helper text |

Myanmar copy needs comfortable line height and must not be forced into tight
single-line layouts. Avoid all-caps transformations and decorative condensed
fonts.

## 4. Spacing, shape, and layout

Use an 8px spacing rhythm: `4, 8, 16, 24, 32, 40, 48, 64px`. Prefer 16px page
padding on small screens, growing to 24px or 32px on larger screens. Content
should remain readable with a comfortable max width rather than stretching edge
to edge.

- Small radius: `8px` for inputs, chips, and compact controls.
- Medium radius: `16px` for cards and primary containers.
- Large radius: `24px` for hero surfaces and prominent upload areas.
- Pill radius: `999px` only for chips and status badges.
- Use subtle borders and soft surfaces before using shadows. Shadows should be
  light, never the primary separator.

Responsive behavior is mobile-first. Support 320px without horizontal scrolling;
compose comfortably at 375px; switch to a wider two-column or centered layout
when useful from 768px; use the available space carefully at 1024px and above.
Touch targets are at least 44×44px.

## 5. Component rules

- **Primary button:** Primary Green fill, white text, clear verb, 44px minimum
  height. Use one dominant primary action per screen.
- **Secondary button:** Surface or Soft Green treatment with Text/Primary Green
  label and a visible border when needed.
- **Text button:** For low-emphasis navigation such as Back; never hide a
  destructive consequence behind ambiguous copy.
- **Input and file control:** Visible label, helpful Myanmar guidance, clear
  focus ring, and validation text next to the control. Do not rely on a hidden
  native control as the only affordance.
- **Card:** Surface background, Border outline, 16px radius, consistent padding.
  Cards group related information; they are not decorative containers.
- **Chip:** Used for preference selection. Selected and unselected states need
  text and visual differences, with keyboard support.
- **Badge:** Short status such as Partial result. Pair with explanatory text.
- **Alert:** Icon, concise title, explanation, and an appropriate recovery
  action. Error and uncertainty alerts must never imply a successful analysis.
- **Loading:** Use a spinner or skeleton plus honest named stages. Never show a
  fake percentage or claim work that is not happening.
- **Navigation:** Keep mobile navigation simple and preserve a clear Back path.

## 6. Accessibility and content rules

- Myanmar-first labels and instructions; use plain, respectful language.
- Every input and button has an accessible name.
- Preserve logical keyboard order and provide a visible focus state.
- Announce async loading and result/error changes with an appropriate live region.
- Do not communicate meaning by color alone; include copy and/or iconography.
- Respect `prefers-reduced-motion` and avoid motion required to understand state.
- Preserve image aspect ratio and provide useful alternative text where images
  convey meaning.
- Do not claim medical certainty, food-safety certification, or complete label
  coverage when the result is partial or unreadable.
