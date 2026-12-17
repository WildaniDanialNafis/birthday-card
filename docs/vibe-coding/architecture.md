# Birthday Card — Architecture

> Living technical map of the reconstructed Birthday Card application. This document describes the repository implementation at the time of inspection; it is not a promise that every detail matches the original deployed source.

## 1. Product overview

Birthday Card is a single-recipient personal birthday experience for Mas Yusfi, sent by Nafis. The application is a static-export Next.js site with an opening gate, a sequence of birthday sections, a candle interaction, and embedded music. Personal copy and media references are centralized in the birthday data module.

The repository represents a reconstruction. Treat the committed source as authoritative; do not assume it is byte-for-byte identical to an earlier production build.

## 2. Technology stack

| Area | Current repository implementation |
|---|---|
| Framework | Next.js 16.5.1 |
| UI | React / React DOM 19.2.0 |
| Language | TypeScript (manifest range ^5.9.3) |
| Styling | CSS in `src/app/globals.css` |
| Media | YouTube privacy-enhanced embed |
| Hosting target | Cloudflare Pages-compatible static export |
| Package manager | npm; lockfile version 3 |

Use the committed package manifest and lockfile as the version authority. Do not add runtime dependencies for agent tooling.

## 3. Repository structure

```text
src/
  app/
    layout.tsx          # document metadata and viewport
    page.tsx            # route entry point
    globals.css         # tokens, layout, responsive and motion styles
  components/
    BirthdayExperience.tsx
    BirthdaySections.tsx
    Reveal.tsx
    celebrate.ts
  data/
    birthday.ts         # personal content and media references
public/
  icon.svg
  fonts/                # local WOFF2 font assets
  photos/responsive/    # currently contains a placeholder asset
docs/vibe-coding/       # product, design, workflow and technical docs
```

The exact repository inventory is authoritative if this map becomes outdated.

## 4. Application entry and component responsibilities

- `src/app/layout.tsx` defines document metadata, viewport/theme behavior, and the root layout.
- `src/app/page.tsx` renders `BirthdayExperience`.
- `BirthdayExperience.tsx` owns the opening-gate lifecycle, page scroll locking, opening/closing state, focus management, and the top-level experience composition.
- `BirthdaySections.tsx` contains `MusicSection` and the birthday content sections, including the candle/surprise interaction, wishes, closing, and footer. The gallery is conditional on configured photo data.
- `Reveal.tsx` progressively reveals content using IntersectionObserver, with an immediate-visible fallback when the API is unavailable.
- `celebrate.ts` provides the canvas-confetti effect and its cleanup behavior.
- `birthday.ts` is the central source for recipient/sender details, birthday copy, wishes, interface copy, and media URLs.

Keep these responsibilities intact unless a task demonstrates a concrete reason to change them.

## 5. Interaction and state flow

### Opening gate

The experience begins behind an opening dialog. The main content remains unavailable to assistive technology until the gate opens. The component manages body scroll locking, keyboard focus, and a delayed transition; reduced-motion preferences alter the transition behavior. After opening, focus moves to the hero heading and the celebration effect is triggered.

### Birthday sections and candle

The candle interaction is one-shot: the component tracks whether it has already been celebrated, reveals the surprise, triggers the celebration effect, and applies the candle-glow state to the closing note. Do not change this sequence or its copy as incidental cleanup.

### Music

The YouTube embed URL is built from the centralized data. The embed requests autoplay and allows autoplay at the iframe level. Audible autoplay is still subject to browser, user-gesture, and platform policies; source configuration cannot guarantee playback.

## 6. Content and media boundaries

Personal content is centralized in `src/data/birthday.ts`. Treat names, dates, age, messages, wishes, and media references as protected product content.

Known constraints from the inspected baseline:

- Recipient: Mas Yusfi; sender: Nafis.
- The birthday data includes a date in December 2026 and a displayed age of 28.
- The gallery data is currently empty, so no real gallery items are rendered.
- The Spotify URL is a search URL, not a selected track.
- Preserve the existing wish phrase “pernikahan lu langgeng”.
- Metadata is represented both in `layout.tsx` and in `birthday.ts` copy data. This duplication is known technical debt; do not silently choose one source or change metadata behavior.

Never invent or replace personal photos, messages, names, music, or other personal content.

## 7. Styling and visual system

Global styles and design tokens live in `src/app/globals.css`. The stylesheet includes local font-face declarations, color tokens, typography, layout, responsive rules, focus styles, and motion/reveal states.

The current stylesheet contains repeated/overridden selectors and legacy/recovery styles. Preserve existing rendering while working on unrelated tasks. Refactor only as a separately scoped task with before/after visual evidence.

The active interface uses Avenir Next/system fallbacks for body text and Cormorant Garamond/Georgia for headings. Maintain the established palette, spacing, typography, and visual identity unless a design change is explicitly approved.

## 8. Responsive behavior, motion and accessibility

The stylesheet contains multiple responsive breakpoints, including 1024px, 900px, 680px, and 370px, plus hover, height, scripting, and reduced-motion conditions. Validate the actual target states and widths when a visual or interaction change is in scope.

Existing accessibility mechanisms include semantic dialog attributes, keyboard focus handling, visible focus styles, content hiding before gate completion, and reduced-motion overrides. These mechanisms are not a claim of full WCAG conformance. Test keyboard and assistive-technology behavior for changes that affect them.

## 9. Performance and security considerations

- Keep the site compatible with static export.
- Prefer local assets and avoid unnecessary runtime dependencies.
- Preserve the YouTube privacy-enhanced host and existing external-link protections.
- Do not introduce secrets, private credentials, or server-only assumptions into the client bundle.
- Keep celebration effects bounded and clean up listeners/canvas resources.
- Consider low-end devices, mobile viewports, and reduced-motion preferences.

## 10. Static export and hosting

`next.config.ts` configures static export, trailing slashes, and unoptimized images. The project is intended for Cloudflare Pages-compatible static hosting. A historical canonical URL or prior deployment reference is not evidence of the currently deployed artifact or deployment status.

Do not change export or hosting configuration without explicit approval and a dedicated validation plan.

## 11. Known recovery artifacts and technical debt

| Item | Current understanding | Handling |
|---|---|---|
| Teacher Corner CSS | Styles remain in the global stylesheet; no active component renders this feature in the inspected application | Retain as a recovery artifact until the product owner decides |
| Gallery/lightbox styles | Styles exist, but gallery data is empty and the inspected component set does not render a populated gallery/lightbox | Do not infer active functionality or delete styles |
| Metadata duplication | Metadata exists in layout and birthday copy data | Document; resolve only in a separate scoped change |
| Repeated CSS overrides | Several repeated/overridden selectors and legacy rules exist | Avoid incidental cleanup |
| Photo placeholder | Responsive placeholder asset exists; no real gallery photos are configured | Do not present it as a real personal photo |
| `tsconfig.tsbuildinfo` | May be generated by type-checking and may appear as an untracked file | Handle separately as repository hygiene after confirming actual status |
| Spotify search URL | It searches rather than identifying one specific track | Preserve until the product owner chooses a track |

## 12. Change rules

1. Read the repository's complete Markdown instruction set before project actions, as required by `AGENTS.md`.
2. Use `prd.md` for scope and acceptance, `design.md` for visual/interaction constraints, and `antislop.md` for quality rules.
3. Preserve existing behavior, copy, visual identity, media, accessibility, and static-export behavior unless explicitly authorized.
4. Prefer the smallest complete change; do not introduce speculative architecture or abstractions.
5. For visual changes, compare browser states at relevant mobile and desktop widths. Source inspection alone is not visual verification.
6. Report exact validation evidence and distinguish PASS, FAIL, BLOCKED, and NOT RUN.

## 13. Baseline verification record

The following checks were reported as passing during an earlier repository audit; they are historical evidence, not a claim that they were rerun while writing this document:

| Check | Historical status | Limitation |
|---|---|---|
| `npm run typecheck` | PASS | Not rerun for this documentation change |
| `npm run build` | PASS | Not rerun for this documentation change |
| `npm audit --omit=dev` | PASS; zero production vulnerabilities reported | Historical result only |
| Browser visual verification | NOT RUN | No current visual acceptance evidence |
| Automated test suite | NOT RUN / no test script identified | No dedicated test script was present in the inspected manifest |

Update this record only with dated, reproducible evidence.
