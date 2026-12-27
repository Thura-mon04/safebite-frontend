# SafeBite

SafeBite is a Myanmar-first AI-powered food ingredient label understanding
application. Users upload a packaged-food label image, review an analysis, and
read Myanmar explanations while original English ingredient names are preserved.
SafeBite provides information to support understanding; it does not diagnose
medical conditions or certify food safety.

## Product purpose

SafeBite is intended for:

- Parents and guardians.
- Health-conscious consumers.
- People with allergies or dietary restrictions.
- Users who need help understanding foreign-language ingredient labels.

AI output must not be treated as a guarantee that a product is safe to consume.

## MVP flow

Preferences Setup → Home → Take or Upload Label Image → Preview → Analyze → Result

The MVP supports one image per scan. Results may be complete or partial/uncertain.
Unreadable labels, network failures, API quota failures, and server failures must
provide clear explanations and retry or re-upload guidance.

## MVP scope

Included:

- Local dietary preferences.
- Single-image camera capture or upload.
- Image preview and replacement.
- Ingredient analysis with Myanmar explanations.
- Informational dietary-preference matching.
- Nutrition information when available.
- Retry and error handling.

Not included in MVP:

- User accounts.
- Scan history.
- Multi-image scans.
- Food-safety certification.
- Medical diagnosis or treatment advice.

## Safety and accuracy principles

- Never fabricate ingredient names, translations, or nutrition values.
- Preserve original English ingredient names alongside Myanmar explanations.
- Display missing nutrition as `Not available`, never zero.
- Communicate partial results and uncertainty clearly.
- Do not produce fabricated analysis for unreadable labels.
- Dietary-preference matches are informational, not medical conclusions.
- Do not label food simply `Safe` or `Unsafe`.
- SafeBite is not medical advice or food-safety certification.

## Current technical status

- Frontend: React + Vite + Tailwind CSS.
- Package manager: npm.
- Analysis: scans are sent to the Laravel analysis API through the service
  boundary. `VITE_API_BASE_URL` is required; there is no demo fallback.
- Backend: the Laravel analysis integration is implemented in
  `src/services/analysisService.http.ts`. It maps product facts, nutrition,
  ingredients, additives, allergens, health concerns, unreadable fields, and
  warnings; missing nutrition stays `Not available`.
- API contract: `POST /api/analyze-food-label` (multipart) as implemented in
  that adapter; see `docs/engineering/DECISIONS.md` (D6).

## Prerequisites and setup

The repository uses npm and includes a committed `package-lock.json`. The exact
Node version remains TBD; use a Node/npm installation compatible with the
repository until that version is explicitly approved.

Install dependencies from the lockfile:

```bash
npm ci
```

Create a local environment file for the analysis API:

```bash
cp .env.example .env.local
```

Set `VITE_API_BASE_URL` to the Laravel backend origin. Vite embeds this value at
build time, so restart the dev server or rebuild after changing it. The value is
required; if it is missing, the scan screen reports a configuration error
instead of producing a result.

The in-app camera uses `getUserMedia`, so production must be served over HTTPS;
`localhost` works for development. If camera access is unavailable, the gallery
fallback remains available.

Start the development server:

```bash
npm run dev
```

## Available scripts

| Script            | Description                                |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the Vite development server.         |
| `npm run build`   | Create a production build with Vite.       |
| `npm run lint`    | Run ESLint across the repository.          |
| `npm run preview` | Preview the Vite production build locally. |

## Documentation

- [`AGENTS.md`](AGENTS.md) — agent instructions and development constraints.
- [`docs/design/README.md`](docs/design/README.md) — design documentation index.
- [`docs/design/DESIGN-SYSTEM.md`](docs/design/DESIGN-SYSTEM.md) — approved visual system.
- [`docs/design/SCREEN-SPECIFICATION.md`](docs/design/SCREEN-SPECIFICATION.md) — approved screen behavior.
- [`docs/engineering/DECISIONS.md`](docs/engineering/DECISIONS.md) — engineering decision log.
- [`docs/project/TASKS.md`](docs/project/TASKS.md) — MVP task board.

## Development workflow

1. Read the applicable project and design documentation first.
2. Follow **Plan → Approve → Implement → Test → Report**.
3. Work on a feature branch.
4. Run lint, build, and manual QA for affected flows and states.
5. Use PR-based review before merging into `main`.

Do not invent unresolved API details or expand MVP scope without explicit
approval. Preserve unrelated user changes and report actual validation results.
