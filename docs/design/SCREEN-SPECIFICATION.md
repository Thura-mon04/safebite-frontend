# SafeBite MVP Screen Specification

This document defines the approved screen behavior and handoff boundary. All
screens use the tokens and components in [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md).
Myanmar is the default UI language.

## Screen requirements

### Preferences Setup

Collect dietary preferences before a personalized scan: allergies, dietary
restrictions, and relevant goals. Use clearly labeled multi-select chips or
equivalent accessible controls. Explain that preferences are saved on this
device with `localStorage`; no account is required. Continue/save must be clear,
and the user can return to edit preferences. Do not present medical claims.

In edit mode, order the page profile-first: a compact title (tape-style
kicker and headline, no hero illustration), then the preference section whose
header carries the inline tally, then the `စားသုံးမှတ်တမ်း` settings group
with the required daily/weekly intake-plan choice and the calorie target card,
the reminder row, and finally the clear-all row at the bottom: editing this
profile is the screen's job, so it starts near the top while rarely-changed
settings sit below it. First-run splits the same content into two steps (see
the first-run flow below): step 1 holds the hero, plan, calorie target, and
reminder row; step 2 holds the preference section (tally in the header plus
cards). The card is a
Surface card with the green calorie icon tile, a Myanmar-first title and help
line, and one required numeric input labeled `သတ်မှတ်ချက် (kcal / day)` for
Daily Intake or `သတ်မှတ်ချက် (kcal / week)` for Weekly Intake, with a quiet
`kcal` suffix. A selected plan requires its matching target before
`ဆက်ရန်` and before Save;
save a separate target for each selected plan. Accept digits only, normalizing
Burmese digits to Latin; reject zero and non-numeric input with an inline
`role="alert"` error. The field takes focus and scrolls into view when
submission is blocked. It persists with the
rest of the preferences, is cleared by
clear-all, and is discarded by the edit-mode discard action
(`ထွက်မည်`).

After the calorie target, include one compact Surface notification button with a
Tomato bell, a short label, and the action `သတ်မှတ်မည်`. Show `ဖွင့်ထားသည်`
when the backend confirms that reminders are enabled. Clicking the row opens
Gmail and Telegram choices.
Telegram opens a bot link; after pressing Start, users return and refresh the
connection status. Gmail opens an email field, sends a six-digit OTP, then
shows an animated sending state while the request is pending, then an OTP field
and a countdown from the server's `otp_expires_in_seconds`
(180 seconds). Resending obeys the server's `retry_after_seconds` cooldown.
OTP verification only proves control of the email address; it does not enable
reminders. After verification, the user separately enables or disables daily
reminders. Clear-all revokes an existing reminder subscription and removes its
local bearer token.

On first-run setup, include one required intake-plan choice with two selectable
Surface options: **Daily Intake** and **Weekly Intake**. Present them as a
single accessible radio group with Myanmar-first descriptions, a visible radio
marker and `နှိပ်၍ ရွေးချယ်ရန်` cue on unselected options, a checked marker and
`ရွေးချယ်ထားသည်` label on the selected option, keyboard operation, and the
approved Fresh Green focus/selection tokens. Give the cards clear pointer,
hover, and focus-visible affordances. Before a plan is selected, both cards have
a restrained Food Accent edge glow. After selection, the chosen card uses a
soft radiant Primary Green edge and the other card fades onto Subtle grey; keep
ow a short inline instruction; respect reduced-motion preferences.

the faded card actionable and restore its warm edge on hover. The unselected
card's small accent label uses Food Accent Ink — the AA-contrast shade of Food
Accent — while the base Food Accent stays decorative only.

Neither option is preselected. First-run setup is a two-step flow with no
Skip action. Step 1 (required) shows the `အဆင့် 1 / 2` indicator, the hero,
the intake-plan choice, the calorie target, and the reminder row behind a
gated primary `ဆက်ရန်`: it advances only when a plan and its valid calorie
target are present, focusing and scrolling to the blocked field otherwise.
Step 2 shows `အဆင့် 2 / 2` with the tally and the four preference cards
behind secondary `နောက်သို့` (returns to step 1 with the draft intact) and
primary `သိမ်းမည်`; nothing on step 2 is required, so the finish action
never blocks. On each step change, move focus to the step heading
(`intake-plan-title` / `preference-sections-title`) so assistive technology
announces the new step. The two summary chips do not exist in any mode; the
clear-all action is edit-mode-only (step 2 keeps the tally as progress in the
section header). Save persists the chosen period together with any optional dietary
preferences. Returning users can change the period in Settings without
erasing their saved entries.

Use the Pantry Paper canvas as a compact, friendly profile-card layout rather
than a newspaper-style list. Keep the brand header; first-run step 1 then
shows a short hero with one tape-style kicker, a two-line Myanmar-first
headline, and one instruction, while edit mode replaces it with a compact
title (same kicker and headline at page-title size, no instruction or
illustration) so the profile starts near the top. The
four fixed preference groups are always-visible Surface summary cards in a
single column on mobile and a 2×2 grid from `sm` up. Each card has a custom
pantry-sticker icon, the section title, a selection count, a short selected-name
preview or quiet empty state, and an explicit `ရွေးမည်` / `ပြင်မည်` action. The
whole card is one accessible button with `aria-haspopup="dialog"`; do not use
accordions, chevron headers, numbered editorial rows, or full-width hairline
lists.

Opening a card launches one focused editor: a bottom sheet on mobile and a
centered dialog from `sm` up. The editor contains the section description, all
option chips, custom-entry controls, and the existing health-condition
disclaimer where applicable. The sheet uses Radix focus trapping, Escape,
background inertness, and restores focus to the card that opened it. The
editor's `ပြီးပါပြီ` action only closes the editor; the sticky `သိမ်းမည်`
action remains the only local-storage save. Changes update the draft immediately
while the editor is open.

Keep the selection tally inline in the profile-section header (beside
`ရွေးချယ်ရန်`) in both empty and populated states. It shows the
preference-only total count — the same number as the per-card badges, so the
tally always reconciles with the cards — and, from `sm` up, four
group-progress segments with a selected-group count. The tally uses the
custom pantry basket icon; the count text carries the meaning, and an empty
tally reads `မရွေးရသေးပါ`. Reserve the header's height so selecting the
first preference never moves the cards. The destructive clear-all action
lives alone in a quiet bottom row at the end of edit mode (never in
first-run, where nothing is stored yet): a danger-tinted trash tile, a short
stored-on-this-device label, and the visible `ဖျက်မည်` action with its
full Myanmar `aria-label`. Clear-all confirmation is a centered Radix modal that explains it removes every SafeBite
item stored on this device, including preferences, both calorie targets, the
selected plan, confirmed intake entries, and any reminder subscription. Require
the exact text `delete`
before enabling its destructive action. Selected option chips use a Soft Green fill,
Primary Green border, a check icon, and `aria-pressed`;
color alone must never communicate selection. Keep the health disclaimer inside the Health
Conditions editor and keep the sticky actions.

The sticky actions live in a step-aware Surface sheet with a rounded top edge
and safe-area padding: first-run step 1 shows the single primary
`ဆက်ရန်`; first-run step 2 shows secondary `နောက်သို့` beside primary
`သိမ်းမည်`; edit mode shows the discard action (`ထွက်မည်`) beside
`သိမ်းမည်`, with Save disabled until the draft differs from what is
stored (discard stays enabled as the exit affordance). Do not add the Home bottom navigation to this
screen; the form's action bar is its only bottom action surface. All existing option
labels, English secondary names, custom-entry behavior, local persistence, and
medical-safety boundaries stay unchanged.

### Home Screen

Use the warm Paper canvas with the full `logo.svg` lockup in a minimal brand
header. The header sits directly on the paper; do not add a mint field, a white
content sheet, or a card around the hero. Use dark text on the paper.
Inside the hero, show one concise Myanmar-first headline and instruction, plus a
real licensed label/pantry photo group. The primary photo is a 4:5 label example
with a green scan-corner motif and a visible `ဥပမာ` tape tag. A flat tomato block
sits behind the photo frame, and two overlapping circular fresh-ingredient
photos support it. The group is illustrative, not a scan result. The fixed Scan
destination in the bottom navigation is the single scan action; do not duplicate
it with a second scan CTA in the hero, and do not stack a separate format/spec
block under the headline. Keep the instruction at one image per scan and do not
imply multi-image upload. The photos must not carry an invented ingredient
translation, nutrition value, or product endorsement.
Below the hero, use a compact horizontal three-step strip—not a large card:
take or choose one label photo, read the ingredients, and understand them in
Myanmar. Keep the labels short. Follow it with the informational disclaimer as a
quiet footnote, not a bordered card. Keep the page focused on a new scan; do not
add scan history or account UI. Do not add nutrition scores, meal suggestions,
or safety verdicts. Place a quiet icon-only control at the top right with no
fill and no label: a History glyph in Text color toggles a separate intake
progress view, and while that view is open the same control becomes an X glyph
that returns Home. It uses the shared Button icon treatment at the utility
radius with a 44px target, hover feedback, a visible Primary Green focus
outline, and its Myanmar accessible name; it has no idle animation. Its intake dashboard shows the selected Daily or
Weekly period, current total versus its goal, a labeled progress bar, and a
concise history of confirmed entries in that period. Daily view groups entries
by local date; Weekly view shows seven local dates and each day's confirmed
total. Include the user's selected allergies and eating habits in a clearly
labeled supporting section, using saved Myanmar preference names. Use a calm
Surface panel on Paper, a yellow → yellow-green → Primary Green progress bar, approved typography,
and explicit kcal/date labels. The bar has an accessible name and numeric text
equivalent; color alone never communicates goal state. Explain that unlogged
food is absent. When the goal is unset or there are no entries, show a useful
empty state without fabricated values. Changing the plan changes the view only;
it does not rewrite or delete entries. Show whether the allergy and eating
preference groups contain choices in the Preferences form. Include a
`ကိုယ်တိုင်ထည့်မည်` action that
lets a user record calories already consumed today, with an optional food name;
the saved amount immediately updates period totals and history. Give this
secondary action a restrained Food Accent border and warm Surface tint, with a
visible focus ring and a text label.

### Home navigation

Home carries exactly three navigation destinations: **Home** (`/`), **Scan**
(`/scan`), and **Settings** (`/preferences`). Side-tab labels use English and
are text-only; the center Scan action is a 64px Primary Green circle with a
white scan icon and no visible label. Its English accessible name remains
`Scan food label`. The rest of the Home copy remains Myanmar-first. The center
action sits inside the bar and does not protrude or break the bar outline. The
active side tab uses Text-colored text plus a small Primary Green dot with
`aria-current="page"`; inactive side tabs use muted text. The tab bar is fixed,
safe-area aware, and every target is at least 44×44px.

The bar renders on Home only in this pass. The center Scan action opens the
full-screen camera view described below; the camera keeps a clear Back path
instead of a tab bar. The hero does not repeat this action with a second scan
button. **Settings** opens the existing preferences form, which keeps its own
sticky actions instead of stacking a second bottom bar. Review and Results never show
the tab bar. Do not add History, Account, or Favorites destinations in MVP.
Results also provides a Home icon in the sheet header, opposite the back
control. After confirming a
saved intake, Continue opens the personal progress view.

### Scanner Camera

Accept exactly one image. The primary scanner is a full-screen, in-app camera
view, not a native file-capture input. It requests a rear-facing live stream,
shows a viewfinder and framing corners, and captures one JPEG frame as the scan
image. Provide a large shutter control, plus clear Back and gallery controls.
Closing the view, capturing a frame, navigating away, or unmounting stops the
camera tracks.

If camera access is unsupported, denied, or unavailable (including an insecure
context), explain the problem in Myanmar and fall back to inspecting/choosing an
image. Gallery input accepts JPG, JPEG, and PNG only. Multi-image selection
remains outside this MVP specification. Show a clear supported-format note and
keep validation feedback in Myanmar near the controls.

### Image Preview

After capture or gallery selection, show the selected image large on the dark
camera surface with a white bottom sheet for the next action. Preserve the
original aspect ratio. Provide **Replace Image** and **Analyze Ingredients**
actions. Back to Home triggers the existing unfinished-scan guard so the
consequence is predictable. Replacing an image returns to the camera and clears
the prior selection. The white sheet may also surface scan errors and the
manual-entry option when the label is unreadable. Starting the analysis begins
the request immediately and hands off to the Ingredient Review sheet; until
the sheet arrives the preview stays in place with a busy analyze action. If
analysis cannot start (missing API configuration), the error stays on this
sheet rather than navigating.

The control row (back, `Label စစ်ဆေးရန်`, replace) is sticky on the dark
surface: in normal flow above the photo at rest, pinned to the top while the
page scrolls, and opaque so content passes behind it instead of through it.
The photo responds to scrolling — scrolling down shrinks it from 100% to 90%
of its size and scrolling back to the top restores it, driven by normalized
scroll progress so the full range is reached on any scroll length. This is a
transform only and must never reflow the sheet below. Under
`prefers-reduced-motion` the photo stays at 100% while the sticky control row
keeps working, because sticky is layout rather than motion.

### Ingredient Review

Present the step as the animated full-height bottom sheet on the dark label
backdrop (see DESIGN-SYSTEM §5, "Bottom sheet presentation and motion"). The
sheet owns every analysis phase: while the request is in flight it shows the
Analysis Loading state inside the sheet, a finished analysis crossfades to the
editable ingredient fields, and a failure slides the sheet back down to the
scan step, which owns the error UI. Without a scan there is no sheet — Empty
Review stays a full page.

Inside the sheet, start with the same single product context card as Results:
scan image, product name, brand, and serving details. It is context only; do not
add nutrition, preference checks, or a verdict before the editable fields. Keep
one merged neutral notice directly under the header: when coverage is partial it
names the backend `unreadable_fields`, and backend `warnings` list under the same
InfoIcon — informational notes, never a safety verdict. Show the editable
ingredient fields as flat rows with hairline dividers — no cards, numerals, or
repeated per-row labels — and place one compact ingredient-status summary above
them. The summary is a composition of the actual review state:
total ingredients plus readable, uncertain, and edited counts (manual entries
only when present). It must expose the same information as text, not color
alone, and it must update as the user edits. Do not add a confidence score,
safety verdict, nutrition chart, or invented category. Keep the optional
manual entry, then preserve the original extracted text as a collapsed
disclosure (`မူရင်းစာသား ကြည့်ရန်`) at the bottom of the sheet so the
reviewable content stays short. The step's action row
lives in the sheet footer: **နောက်သို့** dismisses to the scan step after the
exit animation, and **ရလဒ်ကြည့်မည်** hands off to the results sheet.

### Analysis Loading

Show honest progress feedback using named stages such as preparing, reading the
label, and organizing the result only when those stages reflect real product
work. Show the approved scan illustration — a Soft Green stage around the
ScanIcon with a Primary Green beam sweeping across the barcode icon, static
under reduced motion — beside the decorative skeleton rows, and announce the
stage through an accessible live region. Never display
a fake percentage, countdown, or fabricated intermediate ingredient data. In
the sheet flow this state renders inside the Ingredient Review sheet while the
request is in flight; it never becomes a separate route or a full page of its
own.

### Route Loading

When a lazy route chunk is being fetched, show a branded full-page loading state
with an indeterminate indicator and a polite live announcement. Keep it short
and do not add fake progress or fabricated analysis content.

### Empty and Error Pages

Empty Review and Results states, unknown routes (404), and unexpected app errors
(500) share the same centered Pantry Paper composition: SafeBite lockup, one
supporting icon in a Soft Green tile with a Primary Green hairline (the danger
token colors the 500 icon only), a clear Myanmar-first heading, a short
explanation, and the next
useful action. The 500 page uses the approved danger tokens for its icon only;
the heading and explanation carry the meaning. Never expose raw stack traces.

### Analysis Result

Present the step as the same animated full-height bottom sheet as Ingredient
Review, rising over the label photo when the review sheet hands off. The step
action row (**ပြန်ပြင်မည်**, **Scan အသစ်**) lives in the sheet footer as an
equal pair, with the Home icon in the sheet header opposite the back control;
both actions dismiss the sheet before navigating. Without a finished scan there is
no sheet — Empty Results stays a full page.

Start with one product header built from the single scan image, product name,
brand, and serving size. Do not show a gallery, rating, favorite, shop
affordance, or general fit/unfit verdict. Show one merged neutral notice near
the product header — before the calorie summary — so it is not buried below the
ingredient list: it names the backend `unreadable_fields` when coverage is
partial and lists backend `warnings` under the same InfoIcon; neither is a
safety verdict.

Follow with the calorie summary before any preference check, because calorie
calculation is this step's primary purpose. Show the label's declared value as
the headline; when it is absent but total fat, total carbohydrates, and
protein are all declared in parseable grams, make the headline the macro-derived
estimate prefixed with `≈` and label it as an estimate directly below; when
neither exists show **Not available**, never zero. When the declared calories
string states its basis, show that basis directly under the headline instead
of echoing the raw string — per serving with the serving size beside it, per
100 g/ml, or per package. When the basis is per serving and
`servings_per_container` parses to a positive whole number, also show the
whole-pack total as `servings × amount` with a note that it is calculated from
the label figures; never infer a basis, and never show a pack total from a
per-100 g basis or when either input is missing. Compare against the optional
daily target with a neutral one-sentence notice when the amount exceeds it,
and keep one short disclaimer that the value is the label amount, not the
day's total. Then follow with actual preference checks from
`healthConcerns` (`allergy-match` or `review`); the absence of a concern is
not a safety claim.

Show the nutrition section next as a collapsed disclosure
(`အာဟာရအသေးစိတ် ကြည့်ရန်`) that holds the missing-field explainer (missing
fields read **Not available**, never zero). When total fat, total carbohydrates, and
protein are all declared in parseable grams, render the derived macro-energy
composition band with a text, gram, and percent legend and one merged note that
it is calculated from the label amounts and is not a health rating or safety
certification. Hide the band if any
macro is missing or approximate. The band carries grams and percent shares
only; the calorie number lives in the calorie summary above and is not
repeated as a chip. Group the nutrition fields and keep every
missing field as **Not available**, never zero or a guessed value. Do not add
per-nutrient bars, daily-value percentages, health scores, or invented
categories until an approved reference source exists.

Then include the shared ingredient-status summary before the ingredient detail:
total count, a segmented composition bar, and labeled counts for readable,
uncertain, and edited ingredients (manual entries only when present). This is a
summary of the actual review state, not a confidence score or safety verdict.
Follow with the original ingredient names and Myanmar explanations as flat rows
with hairline dividers — no cards, numerals, or repeated per-row labels —
showing a status badge only for exceptions (uncertain, edited, manual) and
keeping the English name in the row. Show
preference matching with a readable status and explanation, not a certification
claim. Close with one tail block sharing a single heading and border: the label
facts plus the informational-only disclaimer, so the result is never presented
as medical advice or food-safety certification.

## Error and incomplete states

Every state must explain what happened in Myanmar, avoid fabricated content, and
offer the next useful action (retry, replace image, or return home).

| State                | Required message/behavior                                                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Partial result       | Show only information returned, mark uncertainty/coverage clearly, and explain that missing fields are not known. Offer retry or continue with the partial result where appropriate. |
| Unreadable label     | Explain that the image could not be read. Do not render invented ingredients or nutrition. Offer Replace Image and retry.                                                            |
| Network error        | Explain that the connection failed, preserve the selected image when safe, and offer Retry plus a route to replace the image.                                                        |
| API quota error      | Explain that the analysis service is temporarily unavailable due to usage limits. Do not imply user error; offer retry later and return home.                                        |
| Server error         | Explain that SafeBite could not complete the analysis. Offer Retry and Replace Image/Back to Home.                                                                                   |
| Unknown route        | Explain that the page could not be found without blaming the user. Offer a clear return to Home.                                                                                     |
| Unexpected app error | Explain that SafeBite could not render the page. Offer Retry and a return to Home; never expose a stack trace or raw error payload.                                                  |

The error state must be visually distinct through structure, icon, copy, and
accessible labels; color alone is insufficient. Missing nutrition is not an
error by itself and uses `Not available` in the result table.

## Product rules

- Never fabricate ingredients, translations, confidence, or nutrition values.
- AI analysis is informational only—not medical advice and not food-safety
  certification.
- Green never means certified food safety.
- No accounts or general scan history in MVP. The approved calorie-tracking
  flow allows user-confirmed intake entries and their history on this device only.
- Preferences use `localStorage` only through the planned storage boundary.
- A Gemini API key must never be exposed in the Vite frontend.
- Do not invent an upload size limit, backend endpoint, response schema, or API
  contract; those remain implementation/integration decisions outside this spec.

## Developer handoff

| ID    | Priority | Deliverable                                                              | Acceptance criteria                                                                                                                                                        | Owner                |
| ----- | -------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| DS-01 | P0       | Implement Design System V1 tokens, type, spacing, radius, and components | Screens use approved tokens, responsive layout, Myanmar typography, and 44px touch targets                                                                                 | Junior developer     |
| DS-02 | P0       | Implement Preferences Setup and local persistence boundary               | Preferences are editable, accessible, and persist locally without accounts                                                                                                 | Junior developer     |
| DS-03 | P0       | Implement Home, Scanner Camera, and Preview flow                         | One image only; camera-first full-screen view with gallery fallback; supported formats are clear; three Home destinations; replace/analyze/back behavior matches this spec | Junior developer     |
| DS-04 | P0       | Implement Loading and Result states                                      | Honest stage feedback; summary, original names, Myanmar explanations, matching, nutrition, and disclaimer render correctly                                                 | Junior developer     |
| DS-05 | P0       | Implement all incomplete/error states                                    | Partial, unreadable, network, quota, and server states are distinct, safe, and recoverable                                                                                 | Junior developer     |
| DS-06 | P1       | Verify responsive and accessible behavior                                | 320/375/768/1024px checks pass; keyboard focus, live updates, contrast, and reduced motion are addressed                                                                   | Junior developer     |
| DS-07 | P1       | Complete visual QA against approved documents                            | Screens match the design direction and this specification; issues are recorded for review                                                                                  | Product/design owner |

The junior developer owns React/Tailwind implementation, routing, state,
analysis services, responsive behavior, and testing. The product/design owner owns design
direction, the design system, UX specifications, and visual QA. Unresolved API
contracts and integration details require separate approval and must not be
guessed during UI implementation.
