# SafeBite — Engineering Decision Log

**Document purpose:** Source of truth for *why* the project is built the way it is.
Each decision is recorded once here. Other documents reference decision IDs (D1–D12)
instead of restating rationale.

- **Recorded:** 2026-12-08 (Task 1)
- **Status legend:** `Accepted` · `Accepted (details TBD)` · `Proposed` · `Superseded`
- **Related:** [`../project/TASKS.md`](../project/TASKS.md)

---

## Summary

| ID | Decision | Status |
|---|---|---|
| D1 | Myanmar-primary UI; preserve original foreign ingredient names | Accepted |
| D2 | One image per scan for MVP | Accepted |
| D3 | Persist dietary preferences in localStorage | Accepted |
| D4 | Defer scan history from MVP | Accepted |
| D5 | Fresh & Friendly direction with approved Fresh Green palette and typography | Accepted |
| D6 | Analysis service boundary; Laravel analysis contract confirmed | Accepted |
| D7 | HashRouter as the initial routing choice | Accepted |
| D8 | Tailwind CSS for styling | Accepted |
| D9 | Feature branches and PR workflow; no direct pushes to `main` | Accepted |
| D10 | MVP verification = lint + build + manual QA | Accepted |
| D11 | Create a junior-friendly `DEVELOPMENT-GUIDE.md` in a later task | Accepted (timing TBD) |
| D12 | npm as package manager; exact Node version TBD | Accepted (version TBD) |
| D13 | In-app camera capture (getUserMedia) for one-image scans | Accepted |

---

## D1 — Language policy

- **Status:** Accepted
- **Context:** SafeBite targets Myanmar users. Food labels are often in foreign
  languages (English, Chinese, Thai, etc.). No i18n framework exists in the repo.
- **Decision:** Myanmar-primary UI. Original foreign ingredient names appearing on
  the label are preserved as-is in results; explanations are written in Myanmar.
- **Rationale:** Matches the core audience; translating ingredient *names* risks
  inaccuracy, and explanations in Myanmar are the core product experience.
- **Implications:** All UI copy is written in Myanmar; `DESIGN-SYSTEM.md` must cover
  Myanmar typography/readability; `index.html` `lang` attribute must reflect this
  (implementation detail TBD at branding task). No EN locale in MVP.
- **Open detail:** Exact `lang` value and any bilingual labels — TBD at UI copy time.

## D2 — One image per scan

- **Status:** Accepted
- **Context:** Upload could support one or multiple images per analysis.
- **Decision:** One image per scan for MVP.
- **Rationale:** Halves upload/preview/merge complexity inside a 3-week window.
- **Implications:** `ScanProvider` state holds a single image; service interface
  signature is `analyzeImage(image, preferences)`. Multi-image support is post-MVP.

## D3 — Preferences storage

- **Status:** Accepted
- **Context:** Dietary preferences (allergies, goals, restrictions) need to persist.
  No backend, no accounts.
- **Decision:** Persist dietary preferences in `localStorage` (via a typed wrapper,
  planned `src/lib/storage.js`).
- **Rationale:** Zero backend dependency, instant, adequate for MVP personalization.
- **Implications:** Data is device-local and clearable; migration to accounts is
  deferred and must go through the storage wrapper, not direct `localStorage` calls.
  Schema/versioning of the stored key is a future implementation detail (TBD).

## D4 — Scan history deferred

- **Status:** Accepted
- **Context:** Earlier concepts mentioned "recent scans" on Home.
- **Decision:** Scan history is deferred from MVP. Home shows an empty state with
  an upload CTA.
- **Rationale:** Avoids persistence + list + delete flows; keeps the deadline safe.
- **Implications:** Home screen scope is upload-only; no history UI in MVP; history
  is listed under Future tasks in `TASKS.md`.

## D5 — Design direction, palette, and typography

- **Status:** Accepted
- **Context:** Existing repository assets are a purple/cream template identity
  (`#6644d4`, `#f6f4ec` favicon/OG/meta) with no SafeBite brand assets. The
  **Fresh & Friendly** direction, **Fresh Green** palette, and typography choices
  have been finalized.
- **Decision:** Adopt the **Fresh & Friendly** design direction: approachable,
  clean, modern, trustworthy; mobile-first. Use the approved **Fresh Green**
  palette and typography:
  - Primary Green: `#287A55`
  - Soft Green: `#EAF5EE`
  - Background: `#FAF9F5`
  - Surface: `#FFFFFF`
  - Text: `#26332C`
  - Muted: `#66736B`
  - Border: `#E5EAE5`
  - Subtle: `#F1F3EF`
  - Myanmar: Noto Sans Myanmar
  - English: Inter
- **Rationale:** Approved product direction for the target audience.
- **Implications:**
  - The existing purple template branding must eventually be replaced.
  - The approved color tokens and typography are recorded in
    `docs/design/DESIGN-SYSTEM.md`; its type scale and readability rules are the
    implementation reference.
  - Semantic error, warning, and informational treatments must remain
    distinguishable by text, icon, and layout, not color alone.
- **Open detail:** Exact semantic danger/success/warning color treatments remain
  an implementation detail subject to design review; they must not change the
  approved palette tokens above.

## D6 — Analysis service boundary and confirmed API contract

- **Status:** Accepted
- **Updated:** 2026-12-14 (demo fallback removed)
- **Context:** The UI was originally built against a mock analysis service while
  the Laravel backend did not exist. The Laravel analysis endpoint is now
  available; Gemini runs behind that backend — no Gemini call exists in this
  repository.
- **Decision:** Keep a single analysis interface (`src/services/`). The UI imports
  only that boundary. `ScanProvider` uses the HTTP adapter and requires
  `VITE_API_BASE_URL`; a missing URL is a configuration error, never a demo
  fallback. The confirmed contract is:
  - `POST {VITE_API_BASE_URL}/api/analyze-food-label`
  - `multipart/form-data` fields: `image`, `dietary_preferences[]`,
    `allergens_to_avoid[]`
  - accepted response: `{ "success": true, "data": { … } }`, where `data`
    includes `ingredients`, `unreadable_fields`, `nutrition`,
    `health_concerns`, and the optional label fields parsed by
    `analysisService.http.ts`
  - `429` maps to quota, `413`/`422` to upload rejection, and other failures to
    network/service errors.
- **Rationale:** UI can swap implementations without component rewrites while
  keeping the real contract in one adapter.
- **Implications:** UI components import only the interface; the HTTP adapter
  maps every confirmed response field, keeps missing values as `null`, and
  handles success, partial, unreadable, network, quota, and server states.
  Additional endpoints, payload fields, auth, rate limits, and upload-size
  limits must not be assumed; extend this contract only with explicit approval.
  The API key stays server-side.
- **Open questions:** Auth, rate limits, and server-side upload limits are TBD.

## D7 — Routing choice

- **Status:** Accepted
- **Context:** No router is installed. The production nginx configuration is not
  in this repository, so a history fallback (`try_files … /index.html`) is unverified.
- **Decision:** Use **HashRouter** as the initial routing choice.
- **Rationale:** Works with any static server without configuration; deep links
  cannot 404 on unknown nginx setup.
- **Implications:** URLs use `#` (e.g., `/#/results`). Migrating to `BrowserRouter`
  requires verifying the server fallback first — a future, approval-gated change.

## D8 — Styling system

- **Status:** Accepted
- **Context:** The repo uses plain CSS with purple template custom properties.
  The stated project stack is React + Tailwind CSS. Tailwind is **not installed**.
- **Decision:** Use **Tailwind CSS** for styling (installation is an
  approval-gated task).
- **Rationale:** Matches the stated stack; maps cleanly to the 8px spacing system
  and radius tokens; fast for mobile-first UI.
- **Implications:** Requires an approved dependency install (changes
  `package.json` / `package-lock.json`) and a `vite.config.js` change — both
  approval-gated. Design tokens are still defined as CSS custom properties and
  referenced by Tailwind config; use the approved palette and typography recorded
  in D5 and `docs/design/DESIGN-SYSTEM.md`.

## D9 — Git workflow

- **Status:** Accepted
- **Context:** `.github/workflows/deploy.yml` auto-deploys every push to `main`
  (SSH → `git reset --hard` → `npm ci` → `npm run build` → nginx reload) with
  **no lint/test gate**.
- **Decision:** Work on **feature branches** with PR-style review. **Never push
  directly to `main`.**
- **Rationale:** Prevents accidental deployment of unverified work; gives review a
  natural checkpoint.
- **Implications:** Every merge to `main` goes live; `lint` + `build` must pass
  before merge (per D10). Adding an automated CI gate would modify deployment
  configuration and is approval-gated (post-MVP consideration).

## D10 — MVP verification

- **Status:** Accepted
- **Context:** No test runner exists (no vitest/jest/playwright/testing-library).
- **Decision:** MVP verification = `npm run lint` + `npm run build` + a **manual QA
  checklist** (per `docs/project/TESTING.md`, when created).
- **Rationale:** Pragmatic safety net inside the deadline; automated tests are
  deferred (not cancelled).
- **Implications:** Every task reports lint/build results; the manual checklist
  must cover all error states, responsive breakpoints, and Myanmar rendering.
  Automated tests are a Future task.

## D11 — DEVELOPMENT-GUIDE.md

- **Status:** Accepted (timing TBD)
- **Context:** Agent/human guidance will live in `AGENTS.md`, `CONTRIBUTING.md`,
  and the `docs/` set. A junior-friendly guide was requested but risks duplication.
- **Decision:** Create a junior-friendly `DEVELOPMENT-GUIDE.md` **in a later
  task**, after the core docs exist.
- **Rationale:** Keeps Task 1 scope minimal while honoring the need for
  beginner-friendly onboarding.
- **Implications:** Must be created only after `CONTRIBUTING.md` and
  `ARCHITECTURE.md` exist, and must reference them rather than duplicate content.
  Exact timing/scope: TBD.

## D12 — Package manager & Node version

- **Status:** Accepted (version TBD)
- **Context:** `package-lock.json` (lockfileVersion 3) exists; deploy runs `npm ci`.
  The local Node version has **not been verified or agreed**.
- **Decision:** **npm** is the package manager. The exact Node version remains
  **TBD** until verified and agreed.
- **Rationale:** Lockfile and CI already assume npm; pinning Node without
  verification would be inventing a requirement.
- **Implications:** `.nvmrc` / `engines` field / README Node requirements must not
  be added until the version is verified and approved. Verification is tracked as
  a Phase 0 task in `TASKS.md`.

## D13 — In-app camera capture

- **Status:** Accepted
- **Recorded:** 2026-12-12
- **Context:** The MVP originally deferred camera capture (F4). Labels are
  usually photographed, and the first implementation used a native
  file-capture input; product direction requires an in-app camera rather than
  a file picker.
- **Decision:** Add an in-app camera viewfinder on the scanner using
  `navigator.mediaDevices.getUserMedia` with an environment-facing video
  stream. A shutter button draws the current frame to a canvas and sends the
  resulting JPEG `File` through the existing single-image validation, preview,
  and analysis path. The gallery input remains available as a fallback.
- **Rationale:** Keeps the user in SafeBite while framing the label; captured
  files reuse the existing scan state machine and service boundary; the gallery
  remains a reliable fallback.
- **Implications:** Camera access requires a secure context (HTTPS in
  production; `localhost` in development) and user permission. Permission
  denied, missing camera, busy camera, and unsupported-browser states explain
  the problem in Myanmar and fall back to the gallery. The media stream is
  stopped on close, capture, and unmount. One image per scan still holds (D2).
  Supersedes future task F4.

---

## Important qualifications

1. **The Fresh & Friendly direction, Fresh Green palette, and typography are
   approved (D5).** The exact tokens and font choices are recorded in D5 and
   `docs/design/DESIGN-SYSTEM.md`.
2. **The Laravel analysis contract is confirmed for one endpoint** (D6).
   Additional endpoints, payload fields, auth, and upload-size limits remain
   TBD; never assume or invent them.
3. **Node version must remain TBD** (D12) until verified and agreed.
4. **Gemini Free Tier is the planned AI provider, not an implemented
   integration.** No Gemini call exists in the codebase, and an API key must
   never be exposed in the Vite frontend.
5. **Accepted decisions ≠ approved implementation details.** Where an entry says
   `details TBD`, the implementation still requires its own approval.

---

## Open questions

| # | Question | Blocks | Linked decision |
|---|---|---|---|
| Q1 | Exact semantic danger/success/warning treatments | Design token & branding tasks | D5 |
| Q2 | Typography scale application and Myanmar readability QA | DESIGN-SYSTEM.md | D5 |
| Q3 | Exact Node version (verify `node -v`, then agree) | Setup docs / `.nvmrc` | D12 |
| Q4 | ~~Laravel endpoint, payload, response schema~~ — **resolved 2026-12-12**, see D6 | — | D6 |
| Q5 | `lang` attribute value and any bilingual labels | Branding / UI copy | D1 |
| Q6 | Stored-preferences schema/version key | Preferences implementation | D3 |
| Q7 | Whether to add an automated lint/test CI gate | Deploy config change | D9, D10 |
| Q8 | Timing and scope of `DEVELOPMENT-GUIDE.md` | Later docs task | D11 |

---

## Change process

1. Propose the change (context + rationale) and obtain **explicit user approval**.
2. Update this file: edit the entry, bump its status, and note the date.
3. If a decision is replaced, mark the old entry `Superseded` and link the new ID —
   never silently delete history.
4. Update any document that references the old decision ID.
5. Record the change in `docs/project/TASKS.md` if it creates or unblocks work.
