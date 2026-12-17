# Birthday Card — Product Requirements Document

> Product contract for the reconstructed Birthday For Mas Yusfi experience and its explicitly approved editorial redesign.

## 1. Product identity

- Product name: **Birthday For Mas Yusfi**.
- Product type: a personal, single-recipient birthday-card web experience.
- Repository: `WildaniDanialNafis/birthday-card`.
- Deployment target: Cloudflare Pages using Next.js static export.
- Product source of truth: the current committed application, assets, and verified repository documentation.

## 2. Product purpose

Create a personal birthday experience from Nafis to Mas Yusfi. The page should feel like a thoughtful letter delivered through a small, intentional digital experience—not a generic birthday landing page.

The approved direction is **intimate & personal at the core, editorial & cinematic in presentation**.

## 3. Audience and usage

- Primary recipient: Mas Yusfi.
- Primary visitor: the person opening and experiencing the birthday card.
- Main usage context: a browser on desktop or mobile.
- Network-dependent behavior: YouTube playback requires internet access and remains subject to browser autoplay and embedding policies.

Do not infer additional audience roles, analytics needs, accounts, or personalization features.

## 4. Experience arc

The experience is one continuous personal message with a single entry point:

1. **Open:** one quiet, direct invitation. This is the only opening/hero screen.
2. **Read:** the invitation reveals the letter itself immediately. There must not be a second hero, duplicate greeting, or intermediate landing page. The existing letter is the central content.
3. **Reflect:** existing wishes continue the letter as a quiet editorial list, not a generic feature module.
4. **Close:** a one-shot candle interaction leads into the existing closing message and sender signature.

The opening gate is not a numbered content section. Any section numbering must reflect the actual reading order. Navigation, grouping, and composition may change to support the message, but must not create additional steps.

## 5. Functional requirements

1. The opening invitation must provide a clear, keyboard-accessible way into the experience.
2. The existing letter content must remain readable and central.
3. The existing wishes must remain present and retain their wording and meaning.
4. When the visitor opens the invitation, the YouTube player must be created and request muted autoplay (`autoplay=1`, `mute=1`). Keep player controls available so the visitor can enable sound. Browser policy may prevent autoplay; audible autoplay must not be promised. Existing YouTube and Spotify destination URLs remain unchanged.
5. The candle interaction must remain one-shot and show an understandable confirmation.
6. The opening action must reveal the letter directly; no second hero or repeated greeting may intervene.
7. Existing personal copy, sender/recipient facts, birthday facts, and music references must remain intact.
8. The application must remain compatible with Next.js static export and Cloudflare Pages.

## 6. Visual and interaction requirements

- Use an intimate editorial composition with clear typographic hierarchy and deliberate whitespace.
- Replace the previous dark/orange landing-page composition with a warm paper/ink palette and restrained accent.
- Use the local Cormorant Garamond font assets; maintain readable body typography.
- Avoid generic birthday-card patterns, card grids, decorative gradients, excessive glow, and motion without purpose.
- Use Tailwind CSS 4.3.5 for utility styling and CSS theme tokens.
- Use Motion 15.0.3 for purposeful transitions and state feedback.
- Preserve semantic HTML, keyboard access, visible focus, touch usability, and reduced-motion support.
- Keep native scrolling and anchor navigation.

## 7. Content and media constraints

- Do not invent memories, quotations, photographs, captions, personal facts, or additional messages.
- The recovered project contains no actual recipient photos. Do not use the recovery placeholder as a real photo.
- Visual composition and grouping may change; rewriting or removing substantive personal copy requires a separate decision.
- Keep the existing music URLs. Do not promise audible autoplay; muted autoplay remains subject to browser policy. Do not silently change destinations.

## 8. Explicit non-goals

Do not add:
- User accounts, authentication, databases, APIs, or server-side personalization.
- A CMS, admin dashboard, analytics, or tracking.
- A generic template/theme editor or multi-recipient product system.
- Invented personal media or filler content.
- A smooth-scroll engine or multiple animation libraries without a demonstrated requirement.
- A framework migration or state-management library.
- Deployment or domain configuration changes.

## 9. Non-functional requirements

- Responsive behavior must be usable across supported mobile and desktop viewports.
- Interactive elements must have meaningful accessible names, keyboard access, visible focus, and appropriate semantics.
- Motion must respect reduced-motion preferences.
- Keep client-side behavior reliable and dependencies justified.
- Keep assets local when required by the static-export contract.
- Avoid regressions in loading, navigation, media behavior, and reading access.

## 10. Acceptance criteria

- The result has a distinct visual concept and coherent open/read/reflect/close arc.
- The single opening invitation leads directly to the letter, without a duplicate hero.
- The letter is the visual and experiential center.
- The YouTube player loads after the single opening action and requests muted autoplay; sound remains visitor-controlled and subject to browser policy.
- The candle interaction works once and exposes its resulting state accessibly.
- Desktop and mobile compositions are intentionally designed.
- No overflow, clipping, overlapping text, or inaccessible controls.
- Keyboard, focus, touch, and reduced-motion states are checked.
- Dependencies are justified and package manifest/lockfile are synchronized.
- `npm run typecheck` and `npm run build` pass.
- Browser review is performed before claiming visual correctness.
- Static export and Cloudflare Pages compatibility remain intact.

## 11. Evidence and uncertainty

The original TypeScript/React source was not available. The current application was reconstructed from deployment HTML, JavaScript bundles, CSS, and recovered assets. Treat the committed repository as the implementation authority and label assumptions or unresolved behavior explicitly.

## 12. Change control

The product owner explicitly authorized the full visual and interaction redesign on 2026-12-17. This authorization permits changing the previous visual identity, layout, and interaction composition, but does not authorize inventing personal content, changing deployment configuration, merging, or deploying.
