# Birthday Card — Design Contract

> Visual and interaction baseline for the reconstructed Birthday For Mas Yusfi experience. This document protects the current design; it is not a redesign brief.

## 1. Design source of truth

Use this order when resolving design questions:

1. The current rendered application and its committed source/styles/assets.
2. Verified repository documentation and recovered production evidence described in `README.md`.
3. Explicit design direction from the product owner.
4. Agent interpretation only where evidence is missing, and never for personal content.

Do not invent exact token values from screenshots or memory. Read the current CSS and assets before changing a value.

## 2. Established visual identity

Repository documentation records these characteristics:

- Dark visual language with orange accents.
- Locally stored Cormorant Garamond font assets.
- A personal, celebratory composition rather than a generic commercial template.
- Existing typography, copy, spacing, layout, section sequence, and responsive behavior recovered from production evidence.

The current source and rendered application define the exact values, sizing, hierarchy, and component treatment. This document intentionally does not fabricate hex colors, font scales, spacing tokens, or breakpoint values.

## 3. Layout and composition

- Preserve the existing page composition, content widths, alignment, section spacing, and visual hierarchy.
- Preserve the established order and relationship of the opening gate, revealed content, sections, candle interaction, and YouTube player.
- Do not introduce new navigation, panels, cards, or content regions unless the task requires them.
- Avoid layout shift when loading fonts, media, or interactive states.
- Keep the existing visual balance at mobile and desktop sizes.

## 4. Typography and content presentation

- Preserve the current locally stored font assets and their intended usage.
- Do not replace the established typography with default/system fonts as a shortcut.
- Preserve wording, punctuation, language, line breaks where meaningful, and text hierarchy.
- Do not rewrite personal messages for tone or grammar without explicit permission.
- Avoid arbitrary font-weight, letter-spacing, line-height, or text-transform changes.

## 5. Color, surfaces, and decoration

- Preserve the current dark palette and orange accent treatment.
- Read the existing design tokens and CSS before editing colors, shadows, borders, gradients, or surface treatments.
- Do not add decorative effects, gradients, glassmorphism, excessive glow, or generic UI styling without a clear requirement.
- Maintain sufficient contrast and visible interactive states.

## 6. Interaction and motion

- Preserve the opening gate and reveal sequence, including the existing timing and state transitions.
- Preserve the candle interaction and YouTube player behavior.
- Keep controls keyboard-operable with visible focus and meaningful accessible names.
- Respect `prefers-reduced-motion` for non-essential motion.
- Avoid adding motion that delays access to content or makes controls harder to use.
- Do not promise autoplay; browser and embedding policies may restrict media playback.

## 7. Responsive behavior

- Inspect the actual responsive CSS and test relevant viewport sizes before modifying layout.
- Prevent horizontal overflow, clipped controls, overlapping text, and unreachable content.
- Preserve touch usability and adequate interactive target sizes.
- Do not assume desktop layout can simply be scaled down to mobile.
- Report the exact viewport sizes and states checked during visual validation.

## 8. Assets and personal media

- Prefer existing committed assets and local font files.
- Do not use `placeholder-w900.webp` as if it were a real photo of Mas Yusfi.
- Do not source, generate, or fabricate personal photos, messages, or memories without explicit authorization.
- Do not remove or replace recovered assets until their purpose and references have been checked.
- Keep asset paths compatible with static export.

## 9. Accessibility baseline

- Use semantic HTML and native controls where appropriate.
- Ensure keyboard access, logical focus order, visible focus, and accessible names.
- Maintain readable contrast and text scaling behavior.
- Ensure interactive state is not communicated by color alone.
- Check reduced-motion behavior and media controls.
- Do not hide focus outlines without a clear, accessible replacement.

## 10. Visual change protocol

Before a visual change:

1. Capture or inspect the current relevant page/state.
2. Identify the exact requested visual difference.
3. Identify protected neighboring elements and responsive states.
4. Make the smallest targeted change.
5. Compare before/after at relevant viewports and interaction states.
6. Report browser verification evidence. If it was not performed, mark visual validation **NOT RUN**.

A successful build or source review is not proof of visual correctness.

## 11. Design acceptance checklist

- [ ] Existing visual identity is preserved outside the requested scope.
- [ ] Typography and local font loading remain correct.
- [ ] Layout remains coherent on relevant mobile and desktop viewports.
- [ ] No unintended overflow, clipping, overlap, or layout shift.
- [ ] Interactive and focus states remain visible and usable.
- [ ] Reduced-motion behavior is respected.
- [ ] Existing content, section order, and media behavior remain intact.
- [ ] Browser comparison was performed, or visual validation is reported **NOT RUN**.
