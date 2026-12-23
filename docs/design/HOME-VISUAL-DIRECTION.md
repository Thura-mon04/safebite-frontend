# Home Visual Direction

**Status:** Approved for MVP implementation
**Recorded:** 2026-12-12
**Scope:** Home composition and the three-destination Home navigation

## Purpose

This note makes the Home direction explicit so future UI passes stay deliberate
instead of drifting back to a generic green health-scanner template.

The product-owner references are art direction only: warm editorial surfaces,
real food photography, bold type, asymmetry, and simple tape/sticker details.
They are not layouts to copy. The licensed photos used by the implementation are
recorded in [`ASSETS.md`](./ASSETS.md).

## Current direction: Pantry Paper

- A warm paper canvas (`Paper`) across Home instead of a mint brand field.
- An open editorial layout with no enclosing white content sheet or stacked card
  kit.
- A real, licensed label/pantry photo as the single primary example, with a
  green scan-corner motif, a `ဥပမာ` tape tag, and a flat tomato block behind the
  frame.
- Two overlapping circular fresh-ingredient photos (oats with fruit and almonds)
  that add color and texture without becoming a second scan example.
- One large Myanmar-first headline with a flat warm highlight on
  `ဘာတွေပါလဲ`, one short instruction, and no second scan button.
- A compact horizontal three-step strip instead of a large numbered card.
- A quiet disclaimer footnote rather than a bordered card.
- The full `logo.svg` lockup in a minimal header on the paper canvas.
- The existing three-destination bottom navigation: text-only side labels, a
  small active dot, and a 64px Primary Green Scan circle.
- A full-screen, camera-first scan view specified in
  [`SCREEN-SPECIFICATION.md`](./SCREEN-SPECIFICATION.md).

Green stays reserved for the SafeBite scan action and the scan-frame motif.
Tomato and the warm food accent are decorative only. They never communicate
food safety, health, or an analysis result.

## What to borrow

- Warm, tactile paper rather than a saturated full-page brand color.
- Big, confident Myanmar type with a short second line and a flat highlight.
- Real label/ingredient photography, cropped with intent.
- One asymmetry move: the tomato block and overlapping ingredient circles.
- A small tape/sticker detail (`ဥပမာ`) that feels handmade, not like a badge
  system.
- A restrained green scan motif that connects the example photo to the product
  action.
- Strong type hierarchy and a small number of deliberate surfaces.
- A mobile-first composition that stays readable at 320px and still feels
  composed on desktop.

## What not to copy

- A green or mint full-page hero, or a green-dominant palette.
- Delivery, cart, marketplace, map, offer, or price patterns.
- Health scores, star ratings, “not fit” verdicts, nutrition dashboards, diet
  tips, or meal suggestions.
- Fabricated ingredient, translation, or nutrition content.
- AI-generated food, fake packaging, generated labels, or invented label text.
- White text on mint (`2.04:1`) or low-contrast secondary text on paper.
- Tiny labels, dense dashboard chrome, or a pill for every idea.
- Third-party product photography or trademarks without a documented license.
- Attaching an invented ingredient translation to a stock photo.
- A snack-pack collage that implies multiple images can be scanned at once.
- A second scan CTA in the hero when the fixed Scan action already exists.
- A bottom navigation with more than the three approved destinations.
- The tab bar on Review or Results, where the focused back path must remain.
- A second floating bottom bar stacked above a sticky action bar.

## Composition

```text
┌────────────────────────────────────┐
│ SafeBite                           │  paper canvas, minimal header
│                                    │
│ Label ကို ဖတ်မယ်၊                  │
│ [ဘာတွေပါလဲ] သိမယ်                  │  flat warm highlight
│                                    │
│ one short instruction              │
│                                    │      ┌─────────────┐
│                                    │      │ label photo │
│                                    │      │  + scan     │
│                                    │      │  corners    │
│                                    │      └─────────────┘
│                                    │       (oats) (nuts)
├────────────────────────────────────┤
│ လုပ်ပုံ                            │
│ 01 ပုံရိုက်   02 ပါဝင်ပစ္စည်းဖတ်   │  compact strip
│              03 မြန်မာလိုနားလည်   │
│                                    │
│ quiet informational footnote       │
├────────────────────────────────────┤
│ Home          [Scan]      Settings │  fixed Home tab bar
└────────────────────────────────────┘
```

On mobile, the headline and instruction come first and the photo group follows.
From `md`, the headline and photo sit in a two-column editorial composition.
Home keeps the same `max-w-180` reading width as the rest of the flow and 16px
page padding at 320px. The floating tab bar is centered and capped at 380px so
it does not stretch across a desktop viewport.

## Brand header

- Use the full `public/logo.svg` lockup as one image in the Home header. Keep its
  designed mark-to-wordmark proportions and do not add a separate “SafeBite”
  text label beside it.
- Do not split the lockup into a mark plus separate text, and do not place the
  mark in a small white tile. The full logo is the brand signature.
- The logo link has a clear Myanmar accessible name; the image itself is
  decorative because the link label already names the destination.
- Keep the header hit target at least 44px high and preserve a visible Primary
  Green focus outline on the paper canvas.

## Licensed example photo group

- The primary example is `public/images/home-label-example.jpg`: real corked
  pantry jars with `OATMEAL` and `BUCKWHEAT` labels on a warm background.
- The two supporting circles are `public/images/home-example-oats.jpg` (oats
  with fruit) and `public/images/home-example-almonds.jpg` (raw almonds).
- All three are Pexels photos. Source, author, license, local treatment, and alt
  text notes live in [`ASSETS.md`](./ASSETS.md).
- The group is explicitly marked `ဥပမာ`, and each image has descriptive Myanmar
  alt text. These are illustrative photos, not scan results.
- The green scan corners sit on the primary photo as a motif. They are
  decorative and do not imply that the photo is the user's own scan.
- Keep the hero instruction at one image per scan. The overlapping circles are
  supporting food photos, not additional upload slots; do not imply multi-image
  scanning.
- Do not add an invented ingredient name, translation, nutrition value, or
  safety judgment over these photos.
- The photos are illustrative. They do not imply endorsement by the
  photographers or any brand shown.
- If better owned or commissioned images become available, replace the files and
  update `ASSETS.md`; do not hotlink third-party images at runtime.

## Navigation

The Home tab bar has exactly three destinations. Side-tab labels use English;
the center Scan action is a 64px Primary Green circle with the scan icon only.
Its English accessible name remains `Scan food label`. The rest of the Home copy
remains Myanmar-first.

| Destination | Control | Destination |
|---|---|---|
| Home | Text label + active dot | `/` |
| Scan | Inset 64px Primary Green circle, scan icon only | `/scan` |
| Settings | Text label + active dot | `/preferences` |

Implementation boundary:

- The tab bar renders on Home only in this pass. It is fixed above the safe area
  with a solid surface, a visible border, and a restrained shadow. No blur,
  gradient, or glow.
- The inset center Scan circle is the single scan entry point on Home. It sits
  inside the bar so the top border stays continuous; do not use a protruding
  circular FAB that breaks the outline. The hero does not add a second scan
  button; its body copy points to the fixed action.
- Scan is a focused full-screen camera, matching the reference. It keeps a clear
  Back path and does not show the tab bar over the viewfinder.
- Settings opens the existing preferences form. That form keeps its own sticky
  actions, so the tab bar is not duplicated there. Saving (or discarding in
  edit mode) returns to Home.
- Review and Results keep their in-flow Back path and never show the tab bar.
- The active side tab uses Text-colored text and a 6px Primary Green dot with
  `aria-current="page"`; inactive side tabs use muted text. The center action is
  a 64px Primary Green circle with a white scan icon and the accessible name
  `Scan food label`; it is icon-only by design. All targets are at least 44×44px.
- Do not add History, Account, Favorites, or any other tab in MVP.

## Tokens

| Role | Value | Rule |
|---|---|---|
| Paper | `#F3EADB` | Home and Preferences canvas; keep text at 80% Text or higher; no small muted text |
| Tomato | `#D65A3A` | Decorative photo block, step numerals, and Preferences hero stack only; never action/status |
| Primary action | `#287A55` | Center Scan circle, focus, green scan corners; white icon |
| Text | `#26332C` | Headlines, body, step labels; 6.25:1 at 80% on Paper |
| Surface | `#FFFFFF` | Photo frame, ingredient-circle borders, card, tab bar |
| Border | `#E5EAE5` | Tab bar outline and separators on white surfaces |
| Paper rule | `#26332C` at 10% | Thin rules for the compact step strip |
| Warm accent | `#C99043` | Flat headline highlight, `ဥပမာ` tape, and preference sticker-tile wash; decorative only |
| Background | `#F6F8F3` | Supporting background where Paper is not used |
| Mint Surface | `#49CB9D` | Retained brand token; not the current Home canvas; never action/status |

Do not add gradients, glows, glass effects, or a second brand color. The
full-screen camera uses the approved Text color as its dark functional surface,
with white camera controls; this is not a new brand surface.

## Typography

- Keep Noto Sans Myanmar first and Inter for Latin, numbers, and technical text.
- Hero: 32/42 at 320px, 36/46 from 360px through `sm`, up to 40/48 at `md`.
- Compact strip label: 13/20 semibold; it may grow to 14/24 at `sm`.
- Step numerals: 22/24 Inter bold tabular, decorative (`aria-hidden`).
- Body: 16/26 with comfortable Myanmar line height.
- Footnote: 13/20; use Text at 80% on Paper, never Muted below 4.5:1.
- Navigation labels: 13/18 semibold. Do not shrink below 13px.
- Do not force Myanmar into tight single-line layouts or all-caps transformations.

## Interaction

- The center Scan action is the only scan action on Home. The hero does not
  repeat it with a second scan button.
- Keep the hero to one short instruction. The scan view carries camera/gallery
  and file-format details; do not repeat them as a separate hero block.
- The photo group is illustrative and not interactive; no fake scan animation or
  scan-line effect.
- Settings is available from the Home tab bar; the brand header does not
  duplicate it with a second preferences pill.
- Keep the layout keyboard accessible. Focus on paper uses Primary Green; focus
  on the white tab bar uses Primary Green.
- Respect reduced motion. Home has no decorative animation.
- The tab bar must not cover the final content when the page is scrolled to the
  bottom; Home reserves bottom padding including the safe area.

## Anti-patterns

Do not reintroduce:

- a mint/green full-bleed Home hero or a green-dominant page
- blurred glow blobs, gradient washes, or glass panels
- food doodles, SVG hero illustrations, or an icon-in-a-circle for every step
- rotated or floating cards, or a stack of identical white cards
- a large “How it works” card with three long body paragraphs
- translation chips detached from a verified label
- fake scan-line or scanning animations
- delivery, cart, marketplace, map, offer, or price UI
- AI-generated food or generated label packaging
- pill greeting + pill badge + pill icon in the same hero
- camera/gallery and file-format blocks stacked under the hero headline
- a floating tab bar on top of the camera or the preferences save bar
- a protruding circular Scan FAB that cuts the tab bar border or dominates the
  side tabs
- an icon-only center action without an accessible name
- a photo group that implies multi-image scanning when the copy says one image
- a second scan CTA in the hero when the center tab already provides one
- splitting the SafeBite logo into a tiny mark tile plus separate text
- health scores, safety verdicts, nutrition claims, or medical advice

## Acceptance criteria

- Home uses the Paper canvas and has no mint/green full-bleed field.
- The hero reads as a paper editorial composition, not a stack of cards.
- The fixed center Scan action is visible at 320px and 375px.
- The center Scan action stays inset and icon-only, with the accessible name
  `Scan food label`; the side tabs keep visible text labels and an active dot.
- The hero contains no second scan button.
- No horizontal overflow at 320px.
- Tomato and warm-accent details are decorative only and never communicate
  safety or analysis status.
- The photo group uses three real licensed photos, loads above the fold or
  immediately below the hero copy, and is visibly marked `ဥပမာ`.
- The primary photo has a visible green scan-corner motif; the two supporting
  circles are clearly secondary.
- No fabricated ingredient, translation, nutrition, or safety content is
  overlaid on the photos.
- The compact three-step strip reads in one glance and is not three cards.
- The disclaimer is a quiet footnote, not a bordered card.
- The tab bar has exactly three destinations and every target is at least 44px.
- Settings opens `/preferences`; the center Scan action opens `/scan`.
- The scan view is camera-first and full-screen, with a working gallery fallback.
- Home contains no history, account, nutrition-score, or meal-suggestion UI.
- `npm run lint` and `npm run build` pass.
- Screenshots are reviewed at 320, 375, 768, and 1024px.
