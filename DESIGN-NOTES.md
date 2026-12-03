# Design Notes — tref.digitaldesignnyc.co reference study

Studied at 1440×900 and 390×844. All values below are measured directly from the live site (computed styles, GSAP ScrollTrigger instances, DOM inspection) — not guesses. These notes guide the NobelCrest redesign; **no text, images, logo, icons or other assets from the reference are copied** — only the structural/visual/animation language, rebuilt with NobelCrest's own content.

## 1. Fonts

- **Body / labels / nav / buttons**: `Jost` (Google Font) — confirmed via `getComputedStyle(body).fontFamily`.
- **Headings**: `NanumMyeongjo` (Google Font, a Korean high-contrast serif) — confirmed on every `h1`/`h2`.
- Both are free Google Fonts already, so we use them **directly** (not a stand-in) — this satisfies "free Google Font equivalents" exactly since these ARE the actual fonts, and using a font is not copying content/assets.
- The small wordmark-style lettering ("THE / REAL ESTATE FUND / EST.2023") appears to be the same uppercase Jost at wide tracking, not a separate display font — no evidence of a third font family in computed styles. For NobelCrest's own wordmark-style small lettering we'll use Jost uppercase at wide tracking too, optionally trying `Unbounded` (light) as a slightly more "designed" alternative if Jost reads too plain at that size — decide during build.

## 2. Type scale (measured, desktop 1440px viewport)

| Element | Font | Size | Weight | Letter-spacing | Line-height | Color |
|---|---|---|---|---|---|---|
| H1 (hero) | NanumMyeongjo | ~96px | 400 | -2.9px (tight) | ~0.93× | `#F2F1ED` |
| H2 (section) | NanumMyeongjo | ~72px | 400 | -2.9px (tight) | 1× (equal to font-size) | `#F2F1ED` |
| Nav link / label | Jost | 14px | 400 | 1.6px (~0.114em) | normal | `#F2F1ED` / `#DCCBB3` (active/gold) |
| Gold link / button | Jost | 14px | 400 | 1.6px | normal | `#DCCBB3` |

Headings are regular weight (400) — NanumMyeongjo's thin strokes give the "light" look, not an actual font-weight-300. Negative letter-spacing on headings is deliberate (tightens the big serif type). Labels are **uppercase**, ~0.1–0.12em tracking (lighter than the brief's 0.15–0.3em guess — use ~0.1em in practice, it reads closer to the reference).

## 3. Colours (measured)

- Background (consistent through all mid-page sections): `rgb(21, 38, 33)` = **#152621** (deep forest green) — this is the single dominant background across hero-to-investments-to-collage; it does **not** gradually shift section-by-section as hypothesized. It only goes near-black in the final "Join the Club" contact/footer section (visually confirmed in the reference screenshots — approx `#0b0f0d`–`#0d1210`).
- Primary text (ivory): `rgb(242, 241, 237)` = **#F2F1ED**
- Gold/accent (links, underlines, button borders, icons): `rgb(220, 203, 179)` = **#DCCBB3** — a warm muted champagne-gold, NOT a bright/saturated gold. This is lighter and dustier than NobelCrest's existing site gold (`#b48a50`/`#d0ad74`).
- **Decision**: use NobelCrest's own existing gold (`#b48a50` / `#d0ad74`) rather than copying the reference's exact champagne tone — per the brief ("gold accent (use NobelCrest's existing gold)"). Forest green background adopted close to measured values: `#17211c` → `#1b2621` for main sections, `#0b0f0d` for the deepest/contact section.

## 4. Buttons & links

- **Outlined button**: `border: 1px solid` gold, transparent background, gold uppercase text, Jost 14px/1.6px tracking, padding ≈ `10px 28px`. On hover (not GSAP-animated, likely a CSS transition): fills with gold, text flips to dark — we'll implement a smooth fill-wipe.
- **Underlined gold link** ("Learn More" etc.): gold text, no underline at rest in some spots but a `border-bottom: 1px solid` gold on others (e.g. "Investment Inquiry" nav CTA) — treat as: thin gold underline that's always visible at low opacity, animating to full opacity/width on hover (brief's spec: "thin underline that animates on hover").

## 5. Layout / spacing

- Very generous vertical section padding — sections read as full-viewport-height or close to it at 1440px.
- Large bleed images (hero slideshow, investments feature image, collage) commonly run edge-to-edge or very close to it.
- About section: heading overlaps the top of a tall portrait image (heading z-index above image, image inset from the right edge) — exactly as described in the brief.
- Grid is a simple two-column split for text+image sections (roughly 45/55 or 50/50), stacking to one column under ~768px.

## 6. Animation stack (confirmed via `window.gsap`, `window.ScrollTrigger.getAll()`)

- **GSAP 3.3.2 + ScrollTrigger** loaded from cdnjs — confirmed present and active (16 live ScrollTrigger instances inspected on the homepage).
- **No Lenis, no Locomotive Scroll** — `window.Lenis`, `.lenis` class, and smooth-scroll libraries are all absent; `scroll-behavior` is `auto` (native). The reference's "smooth" feel comes entirely from `scrub: true` ScrollTrigger animations tied directly to native scroll position, not a smoothed/lerped scrollbar. (NobelCrest's brief still explicitly asks for Lenis — we add it per the brief, synced properly with ScrollTrigger's ticker, since it's a nice-to-have improvement over the reference, not a requirement to match it exactly.)
- **No pins at all** — every single ScrollTrigger instance found has `pin: false`. The "stuck/frozen" feeling NobelCrest's current site has is NOT how this reference achieves its sticky-looking effects. Instead:
  - "Sticky" visual effects (hero curtain overlap, keyhole shape) are built with **CSS `position: sticky`** on a wrapper, combined with a **scrub-tied transform/opacity animation** on the content inside — the element sticks via plain CSS while GSAP drives a value (scale, opacity, clip) across the scroll range. This is exactly the architecture to use for Step 3 (shape reveal) and the curtain/overlap sections — confirms the existing NobelCrest Framer-Motion sticky-curtain implementation from the previous round was structurally on the right track; we're swapping the animation driver to GSAP ScrollTrigger scrub per the brief, keeping CSS sticky for positioning.
  - **Parallax images** (`.img-float` class on the About portrait and Investments feature image) are plain `scrub: true` ScrollTrigger tweens translating the image's Y position as the page scrolls — short, subtle ranges (duration ~900–1700px of scroll).
  - **Word-by-word text reveal** (the "big text reveal" section) uses a `.slogan-cover` div per line/phrase with `width` animated from `0` as a wipe-mask, staggered across 4 overlapping ScrollTrigger ranges (each ~450px scroll duration, staggered starts ~90px apart) — i.e. each word/phrase's reveal overlaps the next slightly rather than waiting for the previous to finish. We'll replicate this as: each word in a `<span>`, animate `opacity: 0.2 → 1` (brief's spec) scrubbed with staggered start offsets, rather than literally copying their width-wipe technique — opacity-based is what the brief asks for and is simpler/more robust.
  - General content reveals (`.holder.reveal`, `.info-top.reveal` etc.) trigger once (non-scrub `scrub` is `undefined`/absent on these — they fire as a one-time tween on enter, not continuously scrubbed) — confirms "one-time reveals, no re-triggering" is also how the reference itself behaves for card/paragraph-level content, only the hero/parallax/text-wipe elements are continuously scrubbed.

## 7. Navbar behaviour

- **Desktop**: fixed, transparent, overlaid on the hero. Left: Home/About/Investments. Center: stacked logo lockup (THE / REAL ESTATE FUND / EST.2023). Right: Team/Contact + phone as `tel:` link. On the reference, nav text has **no scroll-adaptive background** — it can become hard to read over light content (this is the bug the brief calls out and wants fixed). **Our build adds** a dark translucent + backdrop-blur background that fades in once scrolled past the hero, per the brief.
- **Mobile (390px)**: logo lockup centered at top, hamburger (3 lines) top-right. Tapping opens a full-viewport near-black overlay with large serif (NanumMyeongjo) nav links stacked centered, a small gold icon (their key motif — ours will be a tower/arch SVG) beneath the links, and an × close button top-right. No visible scroll-adaptive nav bar needed on mobile since the overlay covers everything.

## 8. Section inventory (homepage, top to bottom) — reference structure to rebuild with NobelCrest content

1. Hero slideshow (crossfade, Ken Burns zoom implied by `.img-float`-style scrub transforms on slide images; prev/next arrows bottom-center; headline bottom-left, tagline+CTA bottom-right)
2. Shape/keyhole reveal transition into a short "considered approach" statement line
3. About section — portrait image right (parallax), heading overlapping top of image, paragraph + "Learn More" left
4. Big centred text statement, word-by-word opacity reveal, scrubbed
5. Investments/Projects feature — heading+paragraph left, large bleed image right (parallax)
6. Image collage — multiple overlapping images at different parallax speeds + a drawing vertical gold line
7. Repeat of alternating large-image feature blocks (their "Investments" detail page pattern, reusable for our Featured Projects)
8. Contact / "Join the Club" — near-black section, big heading, underline-only 2×2 form grid, outlined submit button, disclaimer/legal paragraph in small tracked type
9. Footer — logo lockup, nav links row, legal text

## 9. Translation plan for NobelCrest (summary — full detail in the brief itself)

- Replace every section's reference imagery with NobelCrest's own real project photography (no stock, no reference-site photos).
- Replace the key icon with an original thin-line gold tower/arch SVG derived from the NobelCrest logo silhouette.
- Keep NobelCrest's own gold (`#b48a50`/`#d0ad74`), adopt the measured forest-to-near-black background range and ivory text color.
- Use Jost + NanumMyeongjo (both free Google fonts, self-hosted/preloaded).
- Rebuild animations with GSAP + ScrollTrigger + Lenis (per brief), using CSS `position: sticky` + scrub tweens for the curtain/shape-reveal sections (matching how the reference actually achieves this, not a GSAP pin), one-time triggers for card/paragraph content, and scrubbed opacity staggers for word-by-word text reveals.
- Fix NobelCrest's current navbar bug entirely (remove the old dark topbar + any fixed-header spacer) and rebuild nav per Step 3 of the brief, including the scroll-adaptive translucent/blurred background the reference itself lacks.
