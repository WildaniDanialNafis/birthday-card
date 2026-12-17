# Birthday Card — Design Contract

> Approved redesign direction: intimate and personal at the core, editorial and cinematic in presentation. The interface should feel like a carefully composed personal letter, not a generic birthday landing page.

## 1. Design source of truth

Resolve design questions in this order:

1. The current committed application, assets, and rendered behavior.
2. Explicit product-owner direction recorded in the PRD and Linear issue WIL-5.
3. Verified reconstruction evidence in README and repository history.
4. Design interpretation only where evidence is missing; never invent personal content.

The original React source was unavailable and the current project was reconstructed from a production deployment. Avoid claims of exact original-source parity.

## 2. Experience concept

The experience is one continuous personal message with three movements:

1. **Open** — a quiet invitation addressed directly to Mas Yusfi.
2. **Read** — the existing letter is the emotional and visual center. Music is optional accompaniment. Existing wishes support the letter rather than competing as separate feature cards.
3. **Close** — the candle is the final deliberate gesture, followed by the existing closing note and signature.

Every visual element and interaction must serve this arc. Avoid unrelated navigation, generic dashboard patterns, stock imagery, decorative card grids, or sections added only to lengthen the page.

## 3. Visual language

- Use a warm paper, ink, and restrained editorial-accent palette.
- Create hierarchy through typography, whitespace, alignment, and editorial numbering—not gradients, glassmorphism, heavy shadows, glowing borders, or ornamental clutter.
- Use the locally stored Cormorant Garamond font assets with an intentional readable sans-serif body face.
- Keep the letter visually dominant. Supporting sections should be quieter.
- Treat the letter as an editorial page, not a floating UI card: avoid heavy shadows and boxed-card styling.
- Use a restrained drop cap, precise rules, and deliberate spacing only when they improve reading rhythm.
- Give the closing candle a quiet, centered ritual on desktop while retaining a natural left-aligned reading flow on mobile.
- Use thin rules and restrained surface separation where they clarify structure.
- Do not add personal photography or substitute the recovery placeholder for a real image.

## 4. Styling and motion libraries

- Tailwind CSS 4.3.5 is the utility and design-token layer. Define project tokens in CSS with `@theme`; avoid adding a separate component design system.
- Motion 15.0.3 is the interaction and transition layer. Use it for purposeful entrances, state transitions, and tactile feedback only.
- Do not add a smooth-scroll engine or a second animation engine without a demonstrated product requirement.
- Keep CSS responsible for stable layout, responsive rules, focus styles, and reduced-motion fallbacks.
- Keep the dependency list small and compatible with Next.js 16.5.1, React 19.2.0, and static export.

## 5. Typography and content

- Preserve the existing Indonesian personal copy, sender/recipient facts, birthday facts, music references, and intended meaning.
- Do not rewrite, shorten, expand, or remove substantive personal messages without a separate product-owner decision.
- Composition, grouping, heading placement, and section presentation may change to support the new experience arc.
- Use the existing local Cormorant Garamond font assets; do not silently replace them with a remote font dependency.
- Ensure long text remains readable at narrow widths and browser zoom.

## 6. Interaction and motion

- The opening invitation must be keyboard-operable and trap focus while modal.
- The letter should be immediately readable; motion must not delay or gate access to the text.
- Music begins automatically when the visitor opens the letter. Request muted autoplay for browser-policy compatibility; keep YouTube controls visible so the visitor can enable sound. Do not claim audible autoplay is guaranteed.
- The candle action is one-shot. Its state must be communicated in text and not only through animation or color.
- Respect `prefers-reduced-motion`; essential information and controls must remain visible and usable.
- Keep native document scrolling and anchor navigation.

## 7. Responsive behavior

- Design mobile and desktop compositions intentionally; do not simply scale the desktop grid.
- Prevent horizontal overflow, clipped headings, overlapping content, and unreachable controls.
- Keep touch targets usable and ensure interactive states do not depend on hover.
- Test at representative narrow mobile and desktop viewport sizes and report the exact dimensions.

## 8. Accessibility

- Use semantic landmarks and native controls.
- Provide meaningful accessible names, logical focus order, visible focus, and keyboard operation.
- Preserve sufficient text/control contrast and browser zoom behavior.
- Use status semantics for the candle confirmation.
- Check keyboard focus in the opening dialog, media disclosure, and closing interaction.
- Reduced-motion mode must not hide content or make any interaction unavailable.

## 9. Visual acceptance checklist

- [ ] The letter is the visual center of the experience.
- [ ] The opening, reading, and closing movements feel like one coherent message.
- [ ] The composition does not resemble a generic collection of birthday cards.
- [ ] Existing personal copy and facts remain intact.
- [ ] No invented recipient photos, memories, or media are present.
- [ ] Desktop and mobile layouts are intentionally composed.
- [ ] YouTube starts muted automatically when the visitor opens the letter; playback controls remain available to enable sound.
- [ ] Keyboard, focus, touch, and reduced-motion states are usable.
- [ ] Static export remains compatible.
- [ ] Browser review is completed before claiming visual correctness.
