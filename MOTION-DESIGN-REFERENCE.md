# NobelCrest Motion Design Reference

## Scope and verification

Live browser inspection was performed on 3 December 2026 for:

- `https://pyzhevsky.estate/` (home page, initial loading state, hero, cookie prompt, navigation controls, residences accordion)
- `https://tref.digitaldesignnyc.co/` (home page, hero controls, editorial sections, enquiry form and footer)

This document records only behaviors visible in the browser session. Hidden or inaccessible implementation details are not claimed as verified.

## Verified reference observations

### Pyzhevsky

- The first paint is a fullscreen loading layer with a restrained percentage label (`LOADING 24%`, later `LOADING 44%`) rather than a spinner.
- The hero is an immersive split composition: a dark editorial field, a large architectural image on the right, and a smaller portrait image window in the center-left.
- Typography is oversized, widely tracked and architectural. Navigation is sparse and fixed around the edges (menu, apartment selection, 3D area map, favourites).
- The page is a long-form narrative with section headings such as FACADE, VIEWS, LOCATION, COURTYARD, RESIDENCES, LOBBY, SERVICE, ENGINEERING and PARKING.
- The DOM exposed deliberate opacity-hidden text blocks and media placeholders, consistent with scroll-triggered sequencing and masked media reveals.
- The residences area exposes an accordion with one expanded item and four collapsed items; the interaction is keyboard-addressable.
- A cookie consent bar is fixed at the bottom of the viewport.
- The observed screenshot showed a neutral charcoal/stone palette, thin rules, restrained shadows and very little card UI.

### TREF

- The home page exposes a large hero with previous/next controls, a logo link, an editorial headline and an investment CTA.
- The content is organized as large editorial modules with generous vertical spacing, a long-form narrative rhythm, and a contact/enquiry form near the end.
- The accessible page did not expose a keyhole mask or a measurable loading duration in the inspected state, so those details are treated as inspiration from the supplied brief rather than verified behavior.

## NobelCrest adaptation

- NobelCrest keeps the Pyzhevsky principles: sparse fixed navigation, oversized Nanum Myeongjo headings, Jost labels, dark forest/ivory/gold palette, architectural image-led sections, editorial whitespace and restrained borders.
- The TREF-inspired opening is implemented as an original TowerMark arch window. It is a fixed overlay, never a layout element, and uses the same architectural photograph family as the destination hero.
- The opening runs once per browser session, has reduced-motion handling, exits cleanly, and cannot create a duplicate hero or scroll spacer.

## Motion system and timings

| Pattern | NobelCrest implementation | Timing |
| --- | --- | --- |
| First-visit introduction | Fixed branded mark → arch window → fullscreen dissolve | ~2.05s normal; ~160ms reduced motion |
| Page entrance/exit | Framer Motion route wrapper | 520ms entrance/exit |
| Hero image movement | Cross-fade plus slow scale settle | 1.2s cross-fade, 7s scale |
| Heading reveal | GSAP line reveal in HeroSlideshow | 1s with 120ms stagger |
| Scroll editorial reveal | GSAP scrubbed word opacity | viewport-driven |
| Image reveal | Clip-reveal component and subtle scale | 700–1200ms component-dependent |
| Menu reveal | Framer Motion staggered links | 300–500ms |
| Interface hover | CSS color/transform feedback | 200–350ms |

## Implementation techniques

- CSS `clip-path` for arch-shaped image windows.
- Fixed overlay for the introduction so it contributes zero document height.
- Framer Motion `AnimatePresence` for route transitions and menu states.
- GSAP + ScrollTrigger for scrubbed word/image movement; Lenis is initialized once and updates ScrollTrigger.
- Native sticky sections for the architectural reveal instead of GSAP pin spacers, avoiding the previously reported blank-scroll/duplicate-hero failure mode.
- `prefers-reduced-motion` branches in the intro, hero, shape reveal and hover rules.

## Technical limitations

- Reference site animation timelines and computed styles were not fully inspectable through the browser accessibility surface; no proprietary source or assets were copied.
- NobelCrest's existing remote Unsplash image fallbacks remain remote dependencies. Project-specific assets in `public/projects` are preserved and used by project data where available.
- No autoplay audio or heavy WebGL dependency was introduced.
