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

### Home Screen

Use a minimal logo and settings/preferences control in the header. The hero has
an illustration, a concise Myanmar-first explanation, and one prominent upload
CTA. Below it, show a vertical three-step explanation of the flow: upload a
label, review the analysis, understand the result. Keep the page focused on a
new scan; do not add scan history or account UI in MVP.

### Scanner Upload

Accept exactly one image. Provide a **Take Photo** action that opens an in-app
camera viewfinder and a **Choose Image** action for files. The camera requests
device access, shows a live preview, and captures one frame as the scan image;
closing or capturing stops the camera. If camera access is unsupported, denied,
or unavailable (including an insecure context), explain the problem in Myanmar
and fall back to Choose Image. Multi-image selection remains outside this MVP
specification. Show a clear supported-format note (JPG, JPEG, PNG). Validation
feedback must be near the controls and written in Myanmar.

### Image Preview

Show a large preview while preserving the original aspect ratio. Provide
**Replace Image** and **Analyze Ingredients** actions. Back to Home discards the
current selection and returns to the empty home flow; the UI should make that
consequence predictable. Replacing an image also replaces the prior selection.

### Analysis Loading

Show honest progress feedback using named stages such as preparing, reading the
label, and organizing the result only when those stages reflect real product
work. Use a spinner/skeleton and an accessible live announcement. Never display
a fake percentage, countdown, or fabricated intermediate ingredient data.

### Analysis Result

Present a concise summary first, followed by the original ingredient names and
Myanmar explanations. Clearly identify uncertainty or partial coverage. Show
preference matching with a readable status and explanation, not a certification
claim. Show nutrition information when provided; every missing field must read
**Not available**, never zero or a guessed value. Keep the informational-only
disclaimer visible: the result is not medical advice and not food-safety
certification.

## Error and incomplete states

Every state must explain what happened in Myanmar, avoid fabricated content, and
offer the next useful action (retry, replace image, or return home).

| State | Required message/behavior |
|---|---|
| Partial result | Show only information returned, mark uncertainty/coverage clearly, and explain that missing fields are not known. Offer retry or continue with the partial result where appropriate. |
| Unreadable label | Explain that the image could not be read. Do not render invented ingredients or nutrition. Offer Replace Image and retry. |
| Network error | Explain that the connection failed, preserve the selected image when safe, and offer Retry plus a route to replace the image. |
| API quota error | Explain that the analysis service is temporarily unavailable due to usage limits. Do not imply user error; offer retry later and return home. |
| Server error | Explain that SafeBite could not complete the analysis. Offer Retry and Replace Image/Back to Home. |

The error state must be visually distinct through structure, icon, copy, and
accessible labels; color alone is insufficient. Missing nutrition is not an
error by itself and uses `Not available` in the result table.

## Product rules

- Never fabricate ingredients, translations, confidence, or nutrition values.
- AI analysis is informational only—not medical advice and not food-safety
  certification.
- Green never means certified food safety.
- No accounts or scan history in MVP.
- Preferences use `localStorage` only through the planned storage boundary.
- A Gemini API key must never be exposed in the Vite frontend.
- Do not invent an upload size limit, backend endpoint, response schema, or API
  contract; those remain implementation/integration decisions outside this spec.

## Developer handoff

| ID | Priority | Deliverable | Acceptance criteria | Owner |
|---|---|---|---|---|
| DS-01 | P0 | Implement Design System V1 tokens, type, spacing, radius, and components | Screens use approved tokens, responsive layout, Myanmar typography, and 44px touch targets | Junior developer |
| DS-02 | P0 | Implement Preferences Setup and local persistence boundary | Preferences are editable, accessible, and persist locally without accounts | Junior developer |
| DS-03 | P0 | Implement Home, Upload, and Preview flow | One image only; camera and gallery inputs; supported formats are clear; replace/analyze/back behavior matches this spec | Junior developer |
| DS-04 | P0 | Implement Loading and Result states | Honest stage feedback; summary, original names, Myanmar explanations, matching, nutrition, and disclaimer render correctly | Junior developer |
| DS-05 | P0 | Implement all incomplete/error states | Partial, unreadable, network, quota, and server states are distinct, safe, and recoverable | Junior developer |
| DS-06 | P1 | Verify responsive and accessible behavior | 320/375/768/1024px checks pass; keyboard focus, live updates, contrast, and reduced motion are addressed | Junior developer |
| DS-07 | P1 | Complete visual QA against approved documents | Screens match the design direction and this specification; issues are recorded for review | Product/design owner |

The junior developer owns React/Tailwind implementation, routing, state, mock
services, responsive behavior, and testing. The product/design owner owns design
direction, the design system, UX specifications, and visual QA. Unresolved API
contracts and integration details require separate approval and must not be
guessed during UI implementation.
