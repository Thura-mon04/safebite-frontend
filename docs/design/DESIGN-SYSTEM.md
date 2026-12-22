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
| Mint Surface | `#49CB9D` | Retained Fresh & Friendly brand surface; not the current Home canvas; never an action or status color |
| Paper | `#F3EADB` | Home, Preferences, and flow-screen canvas; pair with Text, never small Muted text |
| Tomato | `#D65A3A` | Decorative Home photo block, step numerals, Preferences hero stack, and the small reminder-category marker; never an action or delivery-status color |
| Background | `#F6F8F3` | Supporting app background behind primitives where Paper is not used |
| Surface | `#FFFFFF` | Cards, dialogs, input backgrounds, photo frames, tab bar |
| Text | `#26332C` | Main text and headings |
| Muted | `#66736B` | Supporting text, metadata, instructions on Background/Surface |
| Border | `#E5EAE5` | Dividers, card and input borders |
| Subtle | `#F1F3EF` | Secondary surfaces and skeleton backgrounds |
| Food Accent | `#C99043` | Decorative Home highlight/tape, Preferences hero kicker, preference sticker-tile wash, and the unselected calorie-plan card edge; never a safety or analysis signal |
|

| Food Accent Ink | `#97692B` | AA-contrast shade of Food Accent (4.8:1 on Surface) for small accent text such as the unselected intake-plan label; never a fill, border, glow, or signal |


Error, warning, and informational states must remain distinguishable by text,
icon, and layout—not color alone. Do not introduce a new semantic color without
design review. Check contrast for every text/background pairing.

Home, Preferences, and the Scan → Review → Results flow use the Paper canvas.
Use Text at 80% opacity or higher on Paper (Text at 80% is about 6.25:1); do
not use small Muted text there. Tomato is a flat decorative block, step-numeral
color, and Preferences hero-stack color only. Food Accent is the flat headline
highlight, `ဥပမာ` tape, Preferences kicker, and preference sticker-tile wash
only. Food Accent Ink is the AA-contrast shade for small accent text on
Surface (4.8:1) — never a fill, border, glow, or signal. None of these decorative
colors may communicate food safety, health, or an analysis result. On Home,
green stays reserved for the Scan action and scan-frame motif; do not turn Home
into a green-dominant hero. On Preferences, green may appear in selected chips,
primary actions, and focus treatment, but never as a large decorative field.
The Tomato dot beside the reminder heading identifies the notification feature;
verification and enabled states remain explicit text.

Mint Surface is retained for approved brand surfaces, but it is not the current
Home field. It is a large decorative brand surface, not a button fill or a safety
status. Use Text (`#26332C`) on it (6.48:1); white on Mint Surface is only
2.04:1 and must not be used. Secondary text may use Text at 85% opacity or
higher (about 4.6:1 at 85%); do not fade small text below that. Controls placed
on the mint field keep the shared focus pattern but use the Text outline color
so the focus remains visible; controls on Paper use Primary Green.

The full-screen camera and scan preview may use the approved Text color as a
functional dark backdrop with white controls and white text. This is a camera
surface, not a new brand surface or a safety signal. Camera controls keep the
same 44×44px targets and visible focus treatment (white outlines on the dark
surface).

Approved danger tokens (system errors and destructive-action feedback only —
never food-safety verdicts or ingredient judgments):

| Token | Value | Use |
|---|---|---|
| Danger | `#DC2626` | Destructive primary buttons, invalid control borders |
| Danger text | `#B91C1C` | Error copy on Surface/Background |
| Danger surface | `#FEF2F2` | Error surfaces |
| Danger border | `#FECACA` | Error outlines |

Error copy must pair these tokens with an icon or an explicit textual
indicator; color alone never communicates an error.

Approved results alert tokens:

| Token | Value | Use |
|---|---|---|
| Preference review text | `#854D0E` | Dietary preference notes and uncertain allergy evidence |
| Preference review surface | `#FFFBEB` | Yellow background for preference review |
| Preference review border | `#FACC15` | Yellow outline for preference review |
| Allergy match text | `#991B1B` | A selected allergy with direct ingredient evidence |
| Allergy match surface | `#FEF2F2` | Red background for a selected allergy match |
| Allergy match border | `#FCA5A5` | Red outline for a selected allergy match |

Use a visible Myanmar label and an icon with each treatment. Keep the original
label evidence alongside the explanation. Use yellow for possible cross-contact
or other uncertainty, and red when an ingredient listed on the label matches
an allergy selected for the scan.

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
fonts. The Home hero may scale from 32/42 at 320px to 40/48 at `md`; this is an
intentional Home composition exception, not a new type token.

## 4. Spacing, shape, and layout

Use an 8px spacing rhythm: `4, 8, 16, 24, 32, 40, 48, 64px`. Prefer 16px page
padding on small screens, growing to 24px or 32px on larger screens. Content
should remain readable with a comfortable max width rather than stretching edge
to edge.

- Small radius (`rounded-input`, `8px`) for inputs and compact controls.
- Medium radius (`rounded-card`, `16px`) for cards and primary containers.
- Large radius (`rounded-panel`, `24px`) for hero surfaces, camera error panels,
  and preview sheets, including modal dialog surfaces. The flow bottom sheet
  uses it on the top corners only (`rounded-t-panel`).
- Pill radius (`rounded-pill`, `999px`) for chips, status badges, and prominent
  page-level actions (see the button radius rule in §5).

Button radius expresses action role, not decoration. The approved rule is:

| Radius | Applies to |
|---|---|
| Pill | Prominent page-level actions, including primary CTAs and their paired secondary actions: center Scan action in the Home tab bar, Preferences save/skip, Scan "Ingredients ကို ဖတ်မည်", Review "နောက်သို့" and "ရလဒ်ကြည့်မည်", Results "ပြန်ပြင်မည်" and "Scan အသစ်", empty-state CTAs. Also preference chips and status badges. |
| Input (`8px`) | Compact and utility controls: Back (text and icon), Retry, Replace, Cancel, Confirm, other icon actions, inline form actions, sticky action bars, inline confirmation panels, dialogs, and custom-entry controls. |

Peer actions in one page-level action row use the same radius. Keep the
primary/secondary distinction in fill, border, and weight instead of mixing
pill and input radii.

Use subtle borders and soft surfaces before using shadows. Shadows should be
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
- **Text and icon navigation:** Back uses the outline or icon treatment in the
  shared `Button`; never hide a destructive consequence behind ambiguous copy.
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
- **Navigation:** Home carries exactly three destinations: Home, Scan, and
  Settings. Side-tab labels use English; the center Scan action is a 64px
  Primary Green circle with a white scan icon and no visible label. Its English
  accessible name remains `Scan food label`. The rest of the Home copy remains
  Myanmar-first. The center action sits inside the bar and does not protrude or
  cut the bar outline. The two side tabs are text-only, and the active side tab
  uses Text-colored text plus a small Primary Green dot with
  `aria-current="page"`; inactive side tabs use muted text. The bar is fixed,
  safe-area aware, uses a solid surface, and never stacks above the preferences
  Save/Skip bar. The center Scan action is the single scan entry on Home; the
  hero does not add a second scan CTA. Scan is a focused full-screen camera with
  a clear Back path; Review and Results keep their in-flow Back path and never
  show the tab bar.
- **Home visual:** The Home page uses Paper, not a mint field or a white card
  sheet. The hero pairs one short Myanmar-first instruction with a real licensed
  label/pantry photo, a green scan-corner motif, a decorative tomato block, a
  `ဥပမာ` tape tag, and two overlapping ingredient circles. Keep one image per
  scan; the circles are not additional upload slots. The three steps are a
  compact horizontal strip, and the disclaimer is a quiet footnote. Do not add
  delivery/cart/map patterns, health claims, or generated labels. The approved
  intake dashboard opens from the top-right personal control in a separate view while retaining the Pantry Paper
  composition: an elegant Surface panel, a three-color calorie progress gradient
  from yellow through yellow-green to Primary Green, restrained
  Food Accent details, and readable Myanmar copy. Progress is always paired with
  numbers and text; it never implies medical advice or food safety. Keep the scan
  hero and its single Scan action intact. On narrow screens stack the dashboard
  content; from `sm` arrange seven-day history as a compact list with visible
  dates and kcal values.
- **Preferences visual:** Use a compact Pantry Profile composition on Paper:
  a short tape-style kicker, a two-line Myanmar-first headline, one instruction,
  and four always-visible Surface profile cards in one column on mobile and a
  2×2 grid from `sm` up. Each card carries a custom pantry-sticker icon, the
  section title, a count and short selected-name preview when populated, a quiet
  empty state, and an explicit `ရွေးမည်` / `ပြင်မည်` action. The whole card is one
  button that opens the focused editor; do not use accordions, chevron headers,
  numbered editorial rows, or full-width hairlines. Keep descriptions inside the
  editor, not on the summary card.

  The editor is one Radix modal: bottom sheet on mobile, centered dialog from
  `sm` up. It carries the section description, option chips, custom entry, and
  the health disclaimer where applicable. Its neutral outline `ပြီးပါပြီ` closes
  the editor only; the sticky green `သိမ်းမည်` remains the sole local-storage
  save. Restore focus to the card that opened the sheet. Selected chips use Soft
  Green, a Primary Green border, a check icon, and `aria-pressed`. Keep a
  stable-height selection-tally card above the cards with the total count,
  four group-progress segments and selected-group count from `sm` up, and a
  clear-all action when populated; the empty and populated states must not
  change the page layout. Clear-all confirmation is a centered modal, not an
  inline expansion. Use the custom pantry basket and trash icons, with visible
  text carrying the meaning. Keep the health disclaimer inside the Health
  Conditions editor, keep the local-storage note above the actions, and keep
  Save/Skip in a sticky Surface sheet. Do not add the Home tab bar to this form.
  Place one compact Surface notification button below the calorie target: a
  Tomato Bell icon, a short Myanmar label, and a Burmese action cue. Show an
  enabled status only when verified by the backend. Clicking it
  opens a small channel chooser with Gmail and Telegram icons. Telegram opens a
  bot link and requires the user to press Start and refresh the connection status.
  Gmail opens a concise email form, then a
  six-digit OTP form with the backend expiry countdown and resend cooldown.
  OTP proves email ownership only. Show reminder enable/disable controls after
  verification as a separate action.
- **Ingredient status summary:** Review and Results share one hairline
  composition band above the ingredient detail. It shows the total count, a
  segmented status bar, and a text-and-icon legend for readable, uncertain, and
  edited ingredients (plus manual entries only when present). Derive every
  segment from the actual `ReviewedIngredient` statuses; each ingredient belongs
  to exactly one segment, and a user edit takes precedence over the original
  extraction state. Never add a percentage, confidence score, health/safety
  rating, or fabricated category. Use Primary Green for readable, neutral
  hatching for uncertain, and a distinct lighter hatched treatment for edited;
  the labeled counts repeat every visual distinction so color is never the only
  signal. Hide the band when no structured ingredients exist; manual-only text
  must not produce a zero chart. Review and Results share flat ingredient rows
  with hairline dividers — no cards, numerals, or left accents — and show the
  status badge only for exceptions (uncertain, edited, manual), with the badge
  text carrying the meaning.
- **Result product header and preference check:** Results starts with one Surface
  card for the single scan image, product name, brand, and serving size. Use a
  Soft Green image frame and a Primary Green-tinted card outline to connect the
  header to the result palette. Do not add a gallery, rating, favorite, shop CTA, or a general
  "fit / not fit" verdict. Follow it only with actual `healthConcerns`
  (`allergy-match` and `review`); the absence of a concern must never be
  presented as a safety claim.
- **Review product context:** Review reuses the Results product card for scan
  continuity, without nutrition or preference modules. Keep the same Soft Green
  image frame and Primary Green-tinted outline. The original extracted text
  stays preserved behind a collapsed disclosure (`မူရင်းစာသား ကြည့်ရန်`)
  below the manual-entry block.
- **Analysis notice:** Review and Results share one merged neutral notice — a
  Surface card with the shared InfoIcon. It carries the partial-coverage line
  naming the backend `unreadable_fields` when coverage is partial, with the
  backend `warnings` as a readable list in the same card. Do not use danger
  styling or turn warnings into a safety verdict, and render nothing when there
  is nothing to report.
- **Calorie summary:** Results show one calorie summary card before the
  preference checks, because calorie calculation is the step's primary purpose.
  It is a Soft Green card with the `Flame` icon tile: the label's declared value
  as the headline, or a macro-derived estimate as an `≈ … kcal` headline labeled
  as an estimate directly below when the label omits it, or **Not available**
  when neither exists — never zero. Against the
  optional daily target it adds a neutral one-sentence notice when the amount exceeds it,
  using the same preference-review tokens as a `review` concern — never danger
  styling or a verdict. Keep one short disclaimer that the value is the label
  amount, not the day's total. When the label states the amount's basis, show
  it under the headline — per serving with the serving size, per 100 g/ml, or
  per package — instead of echoing the raw string; when the basis is per
  serving and servings per container parse, add the whole-pack total labeled
  as calculated from the label figures. Never infer a basis or a total.
- **Result macro composition:** Results may show one derived macro-energy band
  only when total fat, total carbohydrates, and protein are all declared in
  parseable grams. Calculate relative energy shares from the label amounts and
  show a segmented bar with a text, gram, and percent legend plus one merged
  note that it is derived from the label amounts and is not a health rating or
  safety certification. Place it on a Soft
  Green supporting card. The band carries grams and percent shares only; the
  calorie number belongs to the calorie summary card, not a repeated chip.
  Use approved green tonal segments without red/green good-bad semantics, and
  hide the band when any macro is missing or approximate. Do not add
  per-nutrient progress bars, daily-value percentages, health scores, or
  healthy/unhealthy categories until an approved reference source exists.
  The full nutrition table sits behind one disclosure row
  (`အာဟာရအသေးစိတ် ကြည့်ရန်`) with a chevron; nutrition group headings may
  use a Soft Green pill and Primary Green dot; keep
  the row labels and values readable on Paper.
- **Camera view:** Use the approved Text surface for the full-screen camera and
  preview, white camera controls, a visible framing guide, and a large shutter.
  Stop camera tracks on capture, close, navigation, and unmount. If camera
  access fails, show an icon + text error and a gallery fallback.
- **Image preview controls and photo:** the preview's control row (back,
  `Label စစ်ဆေးရန်`, replace) is sticky on the Text surface — in flow above the
  photo at rest, pinned to the top while the page scrolls, and opaque so
  content passes behind it. The photo scales with scroll: 100% → 90% across
  the page's scroll progress and back, and ±10% is the whole budget. Drive it
  with motion values (no per-frame React renders) and `transform` only, so
  nothing below it reflows. Under `prefers-reduced-motion` the scale is pinned
  to 1 while the sticky row keeps working — sticky is layout, not motion.

### Bottom sheet presentation and motion

Ingredient Review and Analysis Result are presented as one animated,
full-height bottom sheet (`FlowSheet`) instead of a paper page, so the scan
flow reads as a single native stack. The composition mirrors Image Preview:
the captured label photo peeks above the panel on the dark Text backdrop, and
the white Surface panel carries a decorative drag handle, a compact
back/title header, a scrollable content region, and the sticky action bar.

- **Sizing:** the sheet is near full height at every width, caps at
  `max-w-180`, and stays centered; there is no separate mobile and desktop
  layout, and the backdrop stays dark at all breakpoints.
- **Scrolling:** only the content region scrolls, with `overscroll-contain`
  so scroll does not chain to the backdrop. The header and footer stay fixed
  and the page itself never scrolls.
- **Anatomy:** the drag handle and the photo peek are decorative
  (`aria-hidden`); the product header inside the sheet exposes the same
  image with real alt text. The footer is the slot for the step's action row,
  keeping the approved pill radius and 44px touch targets.
- **Dismissal:** back actions route through the unfinished-scan guard and
  run the exit animation first — the sheet slides down, then navigation
  happens. The forward action hands straight over to the next sheet, which
  plays its own rise, so only one sheet moves at a time. Dismissal never
  bypasses the guard, and the guard never delays the animation.
- **Motion budgets:** the sheet entry/exit is a single spring
  (`stiffness 380`, `damping 38`, `mass 0.9`); content crossfades between
  analysis phases are 180ms ease-out. Nothing animates layout, and no other
  element on the sheet moves.
- **Reduced motion:** the sheet wraps its subtree in `MotionConfig
  reducedMotion="user"`, so under `prefers-reduced-motion: reduce` every
  transform in the sheet — the entry/exit slide and the content crossfades'
  offset — drops out to an instant state change, while opacity fades may
  remain. Dismissal notifies the caller right away so navigation is never
  delayed, and the global CSS guard in `index.css` still zeroes CSS
  transitions and animations.
- **Fallback states are not sheets:** Empty Review and Empty Results stay
  full `StateScreen` pages, because they are fallbacks rather than steps of
  the flow.

### Shared UI primitives

Shared primitives live in `src/components/ui/`. They encode the approved radius,
focus, disabled, and touch-target rules, so new UI uses them instead of
re-implementing those rules:

| Primitive | Variants / sizes | Usage rules |
|---|---|---|
| `Button` | `default` (primary), `secondary`, `outline`, `ghost`, `destructive`; `default` (44px), `lg` (48px), `icon` (44×44) | Use `asChild` to style a link as the same action (routes stay real anchors). Radius follows the rule above. |
| `Input` | 44px, input radius | Always paired with a visible `Label`; `aria-invalid` uses danger tokens for form validation only. |
| `Textarea` | input radius, `resize-y` | Surface background; same validation treatment as `Input`. |
| `Label` | 14/20 semibold | Renders a native `label`; associate with `htmlFor`. |
| `Card` | card radius | Group related information. Never add a Card only to increase primitive adoption. |
| `Badge` | `default` (Soft Green), `outline` | Short status only. Never used for food-safety verdicts. |
| `Alert` | `default`, `destructive` | Destructive alerts always render an icon so state is icon + text, never color alone. Reserved for system errors, not ingredient judgments. |
| `Skeleton`, `Spinner` | — | Loading placeholders only, always paired with an honest named stage. |
| `Dialog` | Radix modal | Traps focus, sets `aria-modal`/`aria-labelledby`, moves focus into the dialog, and treats Escape and outside click as cancel/no-op per the screen's intent. Panel uses the panel radius. |

Button radius rule (approved and implemented):

- `Button` defaults to the pill radius: prominent page-level actions and both
  actions in a paired page-level action row.
- Peer actions in one row use the same radius. Hierarchy comes from fill,
  border, and weight, not from mixing pill and input radii.
- Compact or utility actions add `rounded-input` (Back, Retry, Replace, Cancel,
  Confirm, icon actions, inline form actions, sticky-bar actions, confirmation
  panels, dialogs, custom-entry controls).
- `size="icon"` is a 44×44 utility control and carries the input radius.
  The only documented exception is an icon button nested inside a pill chip
  (custom-entry remove), which keeps the pill radius to match its host.

### When a feature component stays custom

Keep a feature-specific control custom when its semantics, geometry, animation,
or state model does not match a primitive. Do not re-wrap an existing custom
control in a primitive only to raise adoption, and never edit a primitive to
serve one feature. Current intentional custom components:

- `BottomNav` — fixed three-destination Home navigation with an inset 64px Scan
  circle and text-only side tabs; it is not a general page shell.
- `CameraView` — full-screen camera surface with framing corners, a shutter,
  gallery fallback, and camera lifecycle/error handling.
- `ScanPreview` — photo-first review surface with a white bottom action sheet.
- `FlowSheet` — full-height animated bottom sheet carrying the Review and
  Results steps: dark backdrop with the label photo peek, decorative handle,
  compact back/title header, internally scrolling content region, and the
  footer action slot. Owns the entry/exit spring, the caller-driven dismissal
  hand-back, and the reduced-motion opt-out.
- `HeroPhoto` — licensed editorial label/pantry photo group with green scan
  corners, overlapping ingredient circles, and an example marker.
- `OptionChip` — multi-select toggle with `aria-pressed`; selected chips pair
  Soft Green, a Primary Green border, and a check icon.
- `PreferenceProfileCard` — full-card button for one fixed preference group;
  shows the sticker icon, title, count, selected-name preview or empty state,
  and opens the focused editor. Not an accordion.
- `PreferenceEditorDialog` — one Radix modal editor for a preference group;
  bottom sheet on mobile, centered dialog from `sm` up, with a Done-only close
  action and a paper body for the chips, custom entry, and disclaimer.
- `PreferenceStickerIcon` — decorative peanut, fork-and-leaf, sparkle, and heart
  pantry stickers; the adjacent section title always carries the meaning.
- `PreferenceSummaryIcon` — decorative pantry basket and trash for the selection
  tally; the adjacent count, group text, and visible clear action carry meaning.
- `AnalysisLoading` — named analysis stages plus the scan-beam illustration: a
  Soft Green stage around the ScanIcon with a Primary Green beam sweeping
  across the barcode, static under reduced motion.
- `RouteLoadingPage` — branded lazy-route pending state with an indeterminate
  indicator and decorative skeleton rows.
- `NotFoundPage` — shared centered 404 page with a Home action.
- `ServerErrorPage` — shared centered 500 page with Retry and Home actions;
  reserved for unexpected app errors, never food-safety judgments.
- `ScanStatus` — compact inline scan error in the camera fallback and preview
  sheet (danger tokens and an icon, but inline geometry rather than a full Alert
  block).
- `SaveErrorAlert` — alert with an inline recovery action in the page flow.
- `StickyActionBar` — sticky Surface action sheet with safe-area padding.
- `ClearAllControl` — stable-height selection tally with total count, group
  progress, and clear-all action; confirmation is a centered modal.
- `SuccessToast` — bottom-center status toast.

These still use approved tokens, the shared focus pattern, and ≥44×44px touch
targets.

### Icon sourcing

Feature and brand icons come from the custom set in `src/components/icons/`
(line-art SVGs that inherit `currentColor` and are `aria-hidden` whenever the
adjacent text carries the meaning): navigation, scan, the pantry-sticker and
tally icons. `lucide-react` is reserved for utility icons — alert glyphs
(`AlertCircle`, `TriangleAlert`) and loaders — plus exactly one feature icon:
`Flame`, the calorie icon shared by the Preferences calorie card and the
Results calorie summary so both calorie surfaces read as one feature. Do not
add other one-off icons; extend the custom set instead.

## 6. Accessibility and content rules

- Myanmar-first body copy, labels, and instructions; use plain, respectful
  language. The three Home navigation destinations are the approved English
  exception: `Home`, `Scan`, `Settings`.
- Every input and button has an accessible name.
- Preserve logical keyboard order and provide a visible focus state. The
  shared focus pattern is a 2px Primary Green outline with a 2px offset;
  full-width disclosure headers may use an inset outline.
- Announce async loading and result/error changes with an appropriate live region.
- Do not communicate meaning by color alone; include copy and/or iconography.
- Modal dialogs trap focus, move focus inside on open, and restore it on close.
  Escape must mean cancel (stay), never an unintended destructive proceed.
- Respect `prefers-reduced-motion` and avoid motion required to understand state.
- Preserve image aspect ratio and provide useful alternative text where images
  convey meaning.
- Do not claim medical certainty, food-safety certification, or complete label
  coverage when the result is partial or unreadable.
