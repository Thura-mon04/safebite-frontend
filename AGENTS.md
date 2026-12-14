# SafeBite Agent Instructions

## Project context

SafeBite is a Myanmar-first AI-powered food ingredient label understanding
application. A user uploads one food-label image per scan. Readable ingredients
are explained in Myanmar while original English ingredient names are preserved.
This repository is the frontend application; the Laravel analysis API is
consumed through the HTTP service adapter using the confirmed contract in
`src/services/analysisService.http.ts`.

## Required documentation order

Before implementing, inspect the applicable sections of these documents:

1. [`docs/engineering/DECISIONS.md`](docs/engineering/DECISIONS.md)
2. [`docs/project/TASKS.md`](docs/project/TASKS.md)
3. [`docs/design/README.md`](docs/design/README.md)
4. [`docs/design/DESIGN-SYSTEM.md`](docs/design/DESIGN-SYSTEM.md)
5. [`docs/design/SCREEN-SPECIFICATION.md`](docs/design/SCREEN-SPECIFICATION.md)

Relevant sections may be read selectively, but applicable approved decisions
must not be ignored.

## Mandatory development workflow

Follow: **Plan → Approve → Implement → Test → Report**.

- Audit existing behavior before proposing changes.
- Explain scope, affected files, risks, and tradeoffs.
- Obtain approval when project instructions require it.
- Do not silently expand scope.
- Validate changes before reporting completion.
- Report actual test results and known limitations.

## Product and architecture constraints

- Keep one image per scan in MVP.
- Do not add accounts or scan history to MVP.
- Store dietary preferences locally through the approved storage boundary.
- Use the shared analysis service boundary; backend integration is approved
  through `src/services/analysisService.http.ts`. Do not add a demo fallback.
- Do not invent Laravel endpoints, payload schemas, URLs, or upload-size limits.
- Do not add additional backend/API integration without explicit approval.
- Never expose a Gemini API key in the Vite frontend.

Never fabricate ingredient names, translations, nutrition values, or certainty.
Missing nutrition must display `Not available`, never zero. AI analysis is
informational only—not medical advice or food-safety certification.

## Code style

Write modern ES6+ JavaScript/TypeScript:

- Declare functions as `const` arrow functions, e.g.
  `const formatLabel = (value: string): string => { … }`, not
  `function formatLabel(…) { … }`. This applies to React components too
  (`export const ScanPage = () => { … }`).
- Use `import`/`export` modules only; no CommonJS `require`/`module.exports`.
- Prefer `const`; use `let` only when a binding is reassigned; never `var`.
- Use arrow callbacks, template literals, destructuring, and `async`/`await`
  instead of string concatenation, positional access, or promise chains.
- A `function` declaration is allowed only when hoisting is genuinely required
  (for example mutually recursive helpers); note the reason next to it.

## Verification requirements

For applicable implementation work, use the repository scripts:

- `npm run lint`
- `npm run build`
- Manual QA of affected user flows and states

Do not imply that a command or QA check passed unless it was actually run.

## Git and change management

- Use feature branches and PR-based review for implementation work.
- Do not push directly to `main`.
- Do not commit or push without explicit user authorization.
- Do not modify dependencies, package manifests, lockfiles, environment files,
  database configuration, or deployment configuration without approval.
- Preserve unrelated work and existing user changes.
- Avoid broad or destructive Git commands.

## Design System Compliance

Before implementing or modifying any UI, follow the approved design documents.
The visual direction is Fresh & Friendly with the approved Fresh Green palette,
Noto Sans Myanmar + Inter typography, Myanmar-first UI, mobile-first responsive
behavior, accessible interaction patterns, and the screen specifications in the
design documentation. Do not invent tokens or contradict those documents.

Preserve these design and safety rules: use the approved tokens; keep original
foreign ingredient names beside Myanmar explanations; distinguish uncertainty;
do not imply food-safety certification; and do not communicate meaning through
color alone.

## Scope and handoff

Keep changes within the requested task. Do not edit decision/task records,
generated assets, dependencies, or configuration unless explicitly requested.
Before handoff, verify relevant UI at mobile and desktop widths, check Myanmar
rendering and keyboard accessibility, and report exact files changed and
validation performed.
