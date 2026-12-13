# Design Enhancement Plan

Site: Jobel V. Golde, personal blog and portfolio. Stack: Vite 8, React 19, React Router 7, Tailwind CSS 4 (JavaScript, not Next.js).

## Audit (before)

Unslop is an agent skill (`.agents/skills/unslop`), not a CLI. Its `references/signs.md` checklist was applied by hand, plus a Playwright measurement pass at 10 widths.

**Strengths**
- A real identity: dark brown and gold, Newsreader with Manrope, own logo, own photos.
- Real writing and project notes, route-level code splitting, SEO and JSON-LD in place.

**Weaknesses**
- Hero buttons and the About nav item pointed to anchors that do not exist (`/#projects`, `/#contact`, `/#about`).
- Both newsletter forms showed "Thanks for subscribing!" without sending anything.
- Resume link pointed to a PDF that is not in the project.
- Lint failed with 5 errors.

**AI design smells:** blurred blobs, radial washes and grain, glass cards, pill eyebrow above every heading, uppercase tracked labels, emoji as project icons, self-assigned skill percentage bars, three equal cards repeated, floating scroll cue and floating 404, hover lift on everything.

**Typography:** justified body text, many small sizes, 10 to 11px tracked labels.

**Layout and spacing:** centered stack on most pages, article body boxed inside a card, About repeats skills twice.

**Interaction:** endless gallery marquee, spans styled as links that are not links, scroll-to-top effect fighting scroll restoration.

**Responsive:** About overflowed by 49 to 96px at 320 to 414.

**Accessibility:** muted text at 3.36:1, no skip link, motion not reduced for JavaScript animations.

**Performance:** about 30MB internship PNGs, 10MB gallery, 1.5MB journey image, 730KB logo shown at 36px, 503KB main chunk.

## Design Goals
Warm, plain-spoken, hands-on. Reading comes first. One quiet system, with richness only in the portrait and photos. Signature: a logbook-style meta column (date, stack, role) beside every entry.

## Current Problems
See the audit above.

## Typography Plan
Newsreader for headings and article text, Manrope for interface, system mono for dates and meta. Weights 400 to 600. Sentence case. Left aligned. Article measure about 68ch.

## Color Plan
Keep the brown and gold. Raise muted text above 4.5:1. Hairlines from the text color. Accent only for links, primary action and selection. Dark only, as before.

## Layout Plan
68rem container, fluid gutter, sections divided by hairlines, two-column editorial grid (meta column plus content), no cards around reading content.

## Navigation Plan
Name and logo, then Writing, Projects, About, Contact. Solid sticky header. Accessible mobile menu.

## Homepage Plan
Introduction with portrait, recent writing, selected projects, technologies.

## Blog Listing Plan
Entry list with search and topic filter.

## Article Plan
Title block, excerpt, body, contents list, reading progress, takeaways, newer/older and related posts.

## Responsive Plan
Single column below 768px, check 320 to 2560 for overflow, 44px targets for standalone controls.

## Animation Plan
One short CSS entrance per page, color and underline hover states, Motion only for reading progress and the project tooltip. No Lenis: native scrolling is better for reading.

## Accessibility Plan
Skip link, landmarks, labelled controls, visible focus, reduced motion, no auto-moving content.

## Performance Plan
Resized WebP copies (originals kept), lazy images, video poster with no preload, Motion out of the main chunk.

## Component Refactoring Plan
Shared data for site and projects, one date formatter (UTC), shared page header, post list and photo strip. Remove unused theme context, dead Tailwind v3 config and replaced About wrappers.

## Dependency Plan
Add nothing to the project. Motion, clsx, tailwind-merge, Lucide and Lenis were already listed. QA tools (Playwright, sharp) live outside the repository.

## Validation Checklist
- [x] Audit typography
- [x] Improve navigation
- [x] Redesign hero
- [x] Improve blog listing
- [x] Improve article layout
- [x] Redesign About, Projects, Contact, 404
- [x] Add motion system
- [x] Improve responsive behavior
- [x] Accessibility review (automated contrast, headings, names, keyboard; no screen reader test)
- [x] Performance review (bundle and asset sizes; no Lighthouse run)
- [x] Lint and build
- [x] Final Unslop review (source and signs list; screenshots still need a human look)

## Open items for Jobel
- [ ] Confirm the figures: 60% faster donor lookup, registration under 30 seconds, 70% less manual entry.
- [ ] Confirm the PRI Inventory and Personal Finance Tracker details and add repository links.
- [ ] Add the resume PDF and set `RESUME_URL` in `src/data/site.js`.
- [ ] Write descriptive alt text for gallery and internship photos.
- [ ] Decide whether me9 to me15 belong in Captured Frames.
- [ ] Look through the screenshots at desktop and phone width.