# Birthday Card — Product Requirements Document

> Product contract for planning and evaluating changes. This PRD describes the reconstructed experience currently represented by this repository; it is not permission to invent features or personal content.

## 1. Product identity

- Product name: **Birthday For Mas Yusfi**.
- Product type: a personal, single-recipient birthday-card web experience.
- Repository: `WildaniDanialNafis/birthday-card`.
- Deployment target: Cloudflare Pages using Next.js static export.
- Product source of truth: the current committed application, assets, and verified repository documentation.

## 2. Product purpose

Present a warm, personal birthday experience for Mas Yusfi through a guided reveal, existing written sections, a candle interaction, and an embedded YouTube experience.

The experience should feel intentional and personal rather than like a generic birthday-card template. Preserve the existing recovered content and behavior unless the product owner explicitly requests a change.

## 3. Audience and usage

- Primary recipient: Mas Yusfi.
- Primary visitor: the person opening and experiencing the birthday card.
- Main usage context: a browser on desktop or mobile.
- Network-dependent behavior: YouTube playback requires internet access and remains subject to browser autoplay and embedding policies.

Do not infer additional audience roles, analytics needs, accounts, or personalization features.

## 4. Current experience and requirements

The following are repository-documented product elements. Verify their current implementation before changing them.

| Area | Requirement |
|---|---|
| Opening gate | Preserve the existing entry/opening interaction and its transition into the card. |
| Reveal sequence | Preserve the existing sequence and state transitions between the card sections. |
| Written content | Preserve the current wording, language, section order, and intended meaning. |
| Candle interaction | Preserve the existing candle/button interaction and its resulting state. |
| YouTube | Preserve the current player integration and account for browser autoplay/embed restrictions. |
| Visual identity | Preserve the established dark visual language, orange accents, locally stored Cormorant Garamond font assets, composition, and responsive presentation. |
| Media | Do not invent or substitute personal photos. The recovered photos configuration was empty; `placeholder-w900.webp` is a recovery asset, not a photo of the recipient. |
| Deployment | Preserve compatibility with Next.js static export and the documented Cloudflare Pages deployment contract. |

## 5. Functional requirements

1. The opening gate must continue to provide the existing way into the experience.
2. The reveal flow must continue to expose the existing sections in their established order.
3. Existing interactive controls must retain their purpose, state behavior, and usable keyboard/focus behavior.
4. The candle interaction must retain its current behavior.
5. The YouTube player must retain its current integration without promising autoplay where browser policy may prevent it.
6. Existing copy and media references must remain intact unless a content change is explicitly requested.
7. The built application must remain compatible with the repository's static-export configuration.

These are preservation requirements, not authorization to rewrite or reimplement the experience.

## 6. Non-functional requirements

- Responsive behavior must remain usable across supported mobile and desktop viewports.
- Interactive elements must have meaningful accessible names, keyboard access, visible focus, and appropriate semantics.
- Motion must respect reduced-motion preferences where applicable.
- Keep client-side behavior reliable and avoid unnecessary dependencies.
- Keep assets local when required by the static-export contract.
- Avoid regressions in loading, navigation, reveal state, and media behavior.

## 7. Explicit non-goals

Unless separately requested, do not add:
- User accounts, authentication, databases, APIs, or server-side personalization.
- A CMS, admin dashboard, analytics, or tracking.
- A new photo gallery or invented recipient photos.
- New messages, memories, sections, or personal facts.
- A generic template/theme editor or multi-recipient product system.
- New animation, sound, or media features solely for decoration.
- A framework migration, state-management library, or architectural rewrite.

## 8. Acceptance criteria for changes

Every product change must state task-specific acceptance criteria. At minimum:

- The requested outcome is implemented and demonstrable.
- Unrequested copy, content, section order, visual identity, and interactions remain unchanged.
- Mobile and desktop behavior relevant to the change are checked.
- Keyboard, focus, semantic, and reduced-motion implications are considered.
- `npm run typecheck` and `npm run build` are run when relevant; report exact outcomes.
- Visual correctness is not claimed without browser verification.
- Static export and deployment assumptions are not changed without explicit approval.
- The final diff contains no unrelated edits, secrets, or generated artifacts.

## 9. Evidence and uncertainty

The original TypeScript/React source was not available. The current application was reconstructed from deployment HTML, JavaScript bundles, CSS, and recovered assets. Therefore:

- Treat current repository source as the implementation authority.
- Treat README reconstruction notes as documented evidence, not proof of byte-for-byte parity with the original source.
- Label assumptions and unresolved behavior explicitly.
- Inspect the implementation and, when needed, compare against available production evidence before making a fidelity claim.

## 10. Change control

A PRD change that alters product purpose, scope, content, protected interactions, or deployment behavior requires explicit product-owner direction. Record the decision and update this document only after the change is agreed.
