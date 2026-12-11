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
| Background | `#F6F8F3` | App/page background |
| Surface | `#FFFFFF` | Cards, dialogs, input backgrounds |
| Text | `#26332C` | Main text and headings |
| Muted | `#66736B` | Supporting text, metadata, instructions |
| Border | `#E5EAE5` | Dividers, card and input borders |
| Subtle | `#F1F3EF` | Secondary surfaces and skeleton backgrounds |

Error, warning, and informational states must remain distinguishable by text,
icon, and layout—not color alone. Do not introduce a new semantic color without
design review. Check contrast for every text/background pairing.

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
fonts.

## 4. Spacing, shape, and layout

Use an 8px spacing rhythm: `4, 8, 16, 24, 32, 40, 48, 64px`. Prefer 16px page
padding on small screens, growing to 24px or 32px on larger screens. Content
should remain readable with a comfortable max width rather than stretching edge
to edge.

- Small radius (`rounded-input`, `8px`) for inputs and compact controls.
- Medium radius (`rounded-card`, `16px`) for cards and primary containers.
- Large radius (`rounded-panel`, `24px`) for hero surfaces and prominent upload
  areas, including modal dialog surfaces.
- Pill radius (`rounded-pill`, `999px`) for chips, status badges, and prominent
  page-level actions (see the button radius rule in §5).

Button radius expresses action role, not decoration. The approved rule is:

| Radius | Applies to |
|---|---|
| Pill | Prominent page-level actions, including primary CTAs and their paired secondary actions: Home scan CTA, Home preferences CTAs, Scan "Ingredients ကို ဖတ်မည်", Review "နောက်သို့" and "ရလဒ်ကြည့်မည်", Results "ပြန်ပြင်မည်" and "Scan အသစ်", empty-state CTAs. Also preference chips and status badges. |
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
- **Navigation:** Keep mobile navigation simple and preserve a clear Back path.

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

- `UploadPanel` — dashed upload target with a hidden native file input.
- `OptionChip` — multi-select toggle with `aria-pressed` and selected states.
- `AccordionSection` — full-width disclosure header with summary pills.
- `AnalysisLoading` — named analysis stages plus the illustration animation.
- `ScanStatus` — compact inline error inside the preview panel (danger tokens
  and an icon, but inline geometry rather than a full Alert block).
- `SaveErrorAlert` — alert with an inline recovery action in the page flow.
- `StickyActionBar` and `ClearAllControl` confirmation — compact panel layouts.
- `SuccessToast` — bottom-center status toast.

These still use approved tokens, the shared focus pattern, and ≥44×44px touch
targets.

## 6. Accessibility and content rules

- Myanmar-first labels and instructions; use plain, respectful language.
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
