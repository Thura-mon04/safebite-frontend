# SafeBite — MVP Task Board

**Document purpose:** Source of truth for *progress*. One checkbox per task; a task
may only be marked `Done` when it is genuinely completed **and verified**
(inspected/tested, with results reported).

- **Target completion:** December 31, 2026
- **Recorded:** 2026-12-08 (Task 1)
- **Status values:** `Not Started` · `In Progress` · `Blocked` · `Done`
- **Priority:** `P0` = critical path / must-have · `P1` = important · `P2` = nice-to-have / future
- **Related:** [`../engineering/DECISIONS.md`](../engineering/DECISIONS.md) (D1–D12, Q1–Q8)

> **Workflow rule:** Plan → present plan → **wait for explicit approval** →
> implement → test → report. Never mark `Done` without verification.

---

## MVP constraints reflected in this board

- Frontend-only repository; the Laravel analysis API is consumed through the HTTP service adapter and requires `VITE_API_BASE_URL` (D6). There is no demo fallback.
- **The Gemini API key must never be exposed in the Vite frontend** — Gemini runs server-side, post-MVP (planned, not implemented).
- Image **capture and upload** are supported; camera capture uses an in-app `getUserMedia` viewfinder with a gallery fallback (D13).
- **One image per scan** (D2).
- Screens: dietary preferences · home/scanner · image preview · loading · results · personalized warnings/nutrition when available.
- **Dedicated unreadable-label error UI** required.
- **Distinguish** unreadable label · partial/uncertain result · network error · API quota error · server error.
- **Clear retry / re-upload actions** on every failure path.
- **Never fabricate ingredients or nutritional values.**
- **Missing nutrition values must not be represented as zero.**
- AI output is **informational only** — not medical advice, not food-safety certification.

---

## Phase 0 — Environment and project foundation

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T0.1 | Verify local Node version and agree the version (resolves D12/Q3) | P0 | Not Started | — | `node -v` output recorded; version explicitly agreed with user; D12 updated only via the approved change process |
| T0.2 | Install dependencies (`npm ci`) and verify baseline build *(approval-gated)* | P0 | Not Started | T0.1 | `node_modules` present; `npm run lint` and `npm run build` both pass; **no** changes to `package.json`/`package-lock.json`; results reported |

## Phase 1 — Documentation and design foundation

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T1.1 | Create `docs/engineering/DECISIONS.md` | P0 | **Done** | — | File exists; D1–D12 each with context/decision/rationale/implications; qualifications, open questions Q1–Q8, change process included; verified by full inspection (Task 1) |
| T1.2 | Create `docs/project/TASKS.md` (this file) | P0 | **Done** | T1.1 | File exists; Phases 0–6 + Future; every task has ID/description/priority/status/dependencies/acceptance criteria; only the two approved files created; verified by inspection + `git status` (Task 1) |
| T1.3 | Create `docs/product/PRD.md` | P0 | Not Started | T1.1 | Product concept, target users, MVP screen list, AI-safety rules, non-goals, Dec 31 deadline; TBD items link to DECISIONS instead of restating rationale |
| T1.4 | Create `docs/design/DESIGN-SYSTEM.md` | P0 | Not Started | T1.3 | Approved Fresh Green palette, Myanmar typography rules, 8px spacing, breakpoints, component specs (buttons/inputs/cards/badges/alerts/dialogs/navigation), loading/empty/error/success patterns, accessibility, mobile interaction patterns; semantic state treatments remain subject to design review |
| T1.5 | Create `docs/design/UX-FLOWS.md` | P0 | Not Started | T1.3, T1.4 | Covers all flows: first-time, preferences, upload, preview/replace, loading, success, unreadable, partial/uncertain, network/quota/server failures, retry/recovery; references PRD + DESIGN-SYSTEM instead of duplicating them |
| T1.6 | Create `docs/engineering/ARCHITECTURE.md` | P1 | Not Started | T1.1 | Folder tree, route table, state model, service interface + mock→Laravel swap procedure, image lifecycle, error taxonomy, storage keys, coding conventions, build/deploy notes (auto-deploy on `main`) |
| T1.7 | Create `docs/project/TESTING.md` | P1 | Not Started | T1.5 | Tier 1 = lint + build + manual checklist covering **every** error state, 4 responsive widths, Myanmar rendering, a11y spot-check; Tier 2 (post-MVP) = vitest/Playwright/axe; references UX-FLOWS checklist items |
| T1.8 | Create root `AGENTS.md` and `CONTRIBUTING.md` | P0 | Not Started | T1.3, T1.6 | AGENTS.md contains the mandatory Plan→Approve→Implement→Test→Report policy, scope control, and documentation reading order; CONTRIBUTING.md contains setup, branch/PR workflow, lint/build gate; neither duplicates docs/ content |
| T1.9 | Create `DEVELOPMENT-GUIDE.md` — junior-friendly guide *(later task per D11)* | P2 | Not Started | T1.8, T1.6, T1.7 | Created only after core docs exist; references CONTRIBUTING/ARCHITECTURE rather than duplicating; timing explicitly approved |
| T1.10 | Rewrite `README.md` for SafeBite | P2 | Not Started | T1.8 | Project overview, setup, scripts, links to `docs/` and agent files; no leftover Vite-template text |

## Phase 2 — Frontend app shell and reusable UI

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T2.1 | Approve and install `tailwindcss`, `@tailwindcss/vite`, `react-router-dom` *(approval-gated)* | P0 | Not Started | T0.2, D8, D7 | Versions verified compatible with Vite 8; install changes only `package.json`/`package-lock.json`; lint + build pass afterward |
| T2.2 | Configure Tailwind + design tokens (`vite.config.js`, `src/index.css`) | P0 | Not Started | T2.1, D5 | Plugin registered; 8px spacing + 16px/24px radii available; color tokens defined from the approved palette; no purple template tokens remain |
| T2.3 | Add Inter + Noto Sans Myanmar typography loading | P1 | Not Started | T2.2, Q2 | Fonts load in `index.html`; Myanmar text renders correctly in browser; type scale matches DESIGN-SYSTEM |
| T2.4 | SafeBite branding pass (`index.html` title/description/OG/`theme-color`, `public/favicon.svg`, OG image) | P1 | Not Started | T2.2 | No "Team 05" text remains anywhere; `theme-color` matches approved palette; favicon/OG use approved brand; no purple remains |
| T2.5 | App shell + HashRouter route table (`src/app/`) | P0 | Not Started | T2.1, D7 | Routes `/`, `/preferences`, `/preview`, `/analyze`, `/results` via HashRouter; AppShell mobile-first (header + outlet + bottom nav → top nav ≥768px); placeholder pages render; lint + build pass |
| T2.6 | Shared UI primitives (`src/components/ui/`) | P0 | Not Started | T2.2 | `Button, Card, Input, Chip, Badge, Alert, Spinner, Skeleton, EmptyState, PageHeader` exist, token-based, keyboard accessible, touch targets ≥44px |
| T2.7 | Error boundary + provider composition (`src/app/providers/`) | P1 | Not Started | T2.5 | App-level ErrorBoundary catches render errors with friendly Myanmar message + reload action; Preferences/Scan providers composed in one place; lint + build pass |

## Phase 3 — Preferences setup

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T3.1 | Preference option data (`src/data/options.js`) in Myanmar | P1 | Not Started | T1.3, D1 | Allergies, health goals, dietary restriction lists in Myanmar; no medical claims; source noted |
| T3.2 | `src/lib/storage.js` + `PreferencesProvider` | P0 | Not Started | D3, T2.6 | Typed get/set with a versioned key (schema recorded in ARCHITECTURE); context exposes prefs + update fn; no direct `localStorage` calls elsewhere; lint + build pass |
| T3.3 | Preferences screen UI | P0 | Not Started | T3.1, T3.2 | Chip-based selection for allergies/goals/restrictions; basic validation; save persists via T3.2; labeled controls; usable at 320px |
| T3.4 | First-run / entry flow into preferences | P1 | Not Started | T3.3, T1.5 | Reachable from Home; matches the first-time flow in UX-FLOWS; skip/continue behavior exactly as flows document specifies |

## Phase 4 — Image scanner and upload flow

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T4.1 | `src/lib/image.js` — validation + object-URL lifecycle | P0 | Not Started | T1.6, D2 | Type/size validation with clear Myanmar error messages; `createObjectURL`/`revokeObjectURL` on replace/unmount; strictly one image |
| T4.2 | `ScanProvider` state machine | P0 | Not Started | T2.5, D2 | States `idle → image-selected → analyzing → result \| error`; single image held; full reset between scans; lint + build pass |
| T4.3 | Scanner screen — in-app camera capture and upload | P0 | In Progress | T2.6, T4.1, D4, D13 | In-app camera viewfinder (`getUserMedia`) plus gallery input; permission-denied and unsupported states fall back to gallery; JPEG/PNG validation feedback; single image only; empty state with both actions (no history per D4); informational disclaimer placement per UX-FLOWS; works at 320px |
| T4.4 | Image preview + replace screen | P0 | Not Started | T4.3 | Preview selected image; "choose another image" and "analyze" actions; safe back navigation; object URL revoked correctly |
| T4.5 | In-app camera capture via `getUserMedia` | P0 | In Progress | T4.1, D13 | Live viewfinder opens on mobile and desktop; canvas capture produces a JPEG through the existing scan path; permission denied/unsupported/insecure-context states show Myanmar guidance with gallery fallback; stream stops on close, capture, and unmount; lint + build pass; real-device QA recorded |

## Phase 5 — Analysis service and result experience

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T5.1 | Service interface (`src/services/analysisService.interface.js`) | P0 | Not Started | T1.6, D6 | JSDoc contract: `analyzeImage(image, preferences) → AnalysisResult`; result schema documented; **no backend endpoint or payload invented** |
| T5.2 | Backend analysis integration (`analysisService.http.ts`) | P0 | In Progress | T5.1 | HTTP adapter posts the image and preferences; maps product facts, nutrition, ingredients, additives, allergens, health concerns, unreadable fields, and warnings; missing values stay `null`/`Not available` (**never 0**); no demo fallback; network/quota/upload/server states handled |
| T5.3 | Service swap point (`src/services/index.js`) | P0 | Not Started | T5.2 | UI imports only this module; switching to a future http implementation = single-file change; lint + build pass |
| T5.4 | Analysis loading screen with transparent stages | P0 | Not Started | T4.2, T5.3 | Named stages visible per UX-FLOWS; progress indication; cancel/back allowed; `aria-live` announcement |
| T5.5 | Results — personalized allergy/dietary alerts | P0 | Not Started | T3.2, T5.3 | Matches result against saved preferences; severity-styled alert cards; explicit no-match state |
| T5.6 | Results — ingredient explanations (Myanmar) | P0 | Not Started | T5.3, D1 | Renders only ingredients present in the result; uncertainty flag rendering; **never invents ingredients** |
| T5.7 | Results — nutrition table | P0 | Not Started | T5.3 | Missing values shown as "not provided"/`—`, **never 0**; informational disclaimer present |
| T5.8 | Results — partial/uncertain communication + disclaimer | P0 | Not Started | T5.6, T5.7 | Uncertainty clearly communicated in Myanmar; "informational only, not medical advice / not certification" disclaimer visible on results |
| T5.9 | Retry / re-upload actions across outcomes | P0 | Not Started | T5.4, T5.5, T5.6, T5.7, T5.8 | Every success/failure/partial outcome offers retry or upload-another; returns the flow to the correct state |

## Phase 6 — Error handling, accessibility, responsive polish, QA

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| T6.1 | Error taxonomy (`src/lib/errors.js`) + distinct error UIs | P0 | Not Started | T5.3, T1.5 | Unreadable / network / quota / server each render **distinguishable** UI (copy, icon, color per DESIGN-SYSTEM) with correct actions; service errors map to UI error kinds in one place |
| T6.2 | Dedicated unreadable-label state | P0 | Not Started | T6.1, T1.5 | Explains the problem in Myanmar; offers re-upload + retry; **never** displays a fabricated analysis |
| T6.3 | Empty and offline states | P1 | Not Started | T2.6, T1.5 | Home empty state; offline detection feeds the network-error path; all states match UX-FLOWS |
| T6.4 | Responsive pass (320 / 375 / 768 / 1024 px) | P1 | Not Started | T5.9 | Every screen verified at all 4 widths; bottom-nav → top-nav transition correct; no horizontal scrolling |
| T6.5 | Accessibility pass | P1 | Not Started | T6.4 | Visible focus + logical order; contrast checked against approved palette; inputs labeled; `aria-live` on async regions; targets ≥44px; `prefers-reduced-motion` respected |
| T6.6 | Myanmar rendering QA | P1 | Not Started | T2.3, D1 | Mixed Myanmar/foreign text renders correctly on mobile; legibility (size, line-height) verified per DESIGN-SYSTEM |
| T6.7 | Execute manual QA checklist | P0 | Not Started | T6.1, T6.2, T6.3, T6.4, T6.5, T6.6, T1.7 | Full `TESTING.md` checklist executed; defects logged in this file with status; results reported |
| T6.8 | Pre-merge verification (`npm run lint` + `npm run build`) | P0 | Not Started | T6.7 | Both pass on the release branch; merge to `main` only after explicit approval (D9, D10) |
| T6.9 | Release buffer & final review (Dec 29–31) | P0 | Not Started | T6.8 | Final review against PRD scope; buffer absorbs slippage; deploy occurs only via the approved merge |

## Future — post-MVP

| ID | Description | Priority | Status | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|
| F1 | Laravel backend + real API contract | P2 | Not Started | Q4, D6 | Contract explicitly approved first; http service wired through the swap point; **no UI component rewrite** |
| F2 | Real Gemini integration (server-side) | P2 | Not Started | F1 | API key lives **only** on the server — never in the Vite frontend; quota/error behavior verified against the real API |
| F3 | Automated tests (vitest + testing-library, Playwright, axe) | P2 | Not Started | T6.8, D10 evolution | Runner installed with approval; core-flow tests green in CI |
| F5 | Scan history (local → server) | P2 | Not Started | D4 reversal approval, F1 | Scope approved before start; CRUD per approved design |
| F6 | Accounts & cloud sync of preferences | P2 | Not Started | F1, D3 evolution | Migration path from localStorage without data loss |
| F7 | Automated lint/test gate before deploy | P2 | Not Started | Q7, deploy-config approval | Workflow gates merge; deploy behavior otherwise unchanged |

> Camera capture (former F4) moved to MVP as T4.5 (D13).

---

## Status summary

| Phase | Total | Done | In Progress | Blocked | Not Started |
|---|---|---|---|---|---|
| Phase 0 — Environment | 2 | 0 | 0 | 0 | 2 |
| Phase 1 — Documentation | 10 | **2** (T1.1, T1.2) | 0 | 0 | 8 |
| Phase 2 — Shell & UI | 7 | 0 | 0 | 0 | 7 |
| Phase 3 — Preferences | 4 | 0 | 0 | 0 | 4 |
| Phase 4 — Scanner | 5 | 0 | **2** (T4.3, T4.5) | 0 | 3 |
| Phase 5 — Mock analysis & results | 9 | 0 | 0 | 0 | 9 |
| Phase 6 — Errors, a11y, QA | 9 | 0 | 0 | 0 | 9 |
| Future | 6 | 0 | 0 | 0 | 6 |
| **Total** | **52** | **2** | **2** | **0** | **48** |

**Design status:** The Fresh Green palette and Noto Sans Myanmar + Inter typography
are approved in `DECISIONS.md`. Q1 remains open for semantic danger/success/warning
treatments, and Q2 remains open for typography-scale application and Myanmar
readability QA; neither blocks the design foundation documentation.

---

## Rules for updating this board

1. Update `Status` only when work actually starts/finishes; never pre-mark `Done`.
2. `Done` requires verification (inspection, `npm run lint`, `npm run build`, or manual QA as the task defines) **and** a report of results.
3. New tasks get the next free ID in their phase; never renumber existing IDs.
4. Scope changes require an approved update to `PRD.md` **and** an entry in `DECISIONS.md`.
5. Approval-gated tasks (marked *(approval-gated)*, or touching dependencies/config/deploy) must not start without explicit user approval.
