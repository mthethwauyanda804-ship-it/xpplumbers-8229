# XP Plumbers — Design System v2 (Marcelo-tier)

## Reference
Full-bleed cinematic premium website. Inspired by Ferrari/Saratoga tier designs from @MARCELODESIGNXH.
Key traits: image bleeds over/under UI chrome, huge type behind subject, floating stat cards, dark immersive.

## Visual Direction
- Hero: Full-viewport dark scene, plumbing/water imagery, hero subject overlapping UI elements
- 3D depth: layered z-index stacking, elements appear to float in 3D space
- Typography: Massive display font that goes BEHIND the hero visual — text and image interleaved
- Floating cards: stats / service info hover as glassmorphic panels
- Minimal chrome: very thin nav, hairline dividers, almost no boxes
- Color: near-black base (#080C14), electric cyan/blue accent (#00D4FF), warm steel highlights

## Colors
- bg-base: #080C14
- bg-mid: #0C1220
- bg-card: rgba(14,22,40,0.7) — glassmorphic
- accent: #00D4FF (cyan-electric)
- accent-warm: #3B82F6 (blue)
- glow: rgba(0,212,255,0.15)
- text-primary: #FFFFFF
- text-muted: #5A7089
- border: rgba(0,212,255,0.12)

## Fonts
- Display: Bebas Neue (hero, section headings — massive)
- UI: DM Sans (body, labels)
- Code/Labels: DM Mono (tags, counters, small caps)

## Key Layout Patterns
1. Hero: full-bleed bg image/gradient, massive type (100px+) split across layers, floating spec cards
2. Services: horizontal scroll or asymmetric grid, not boring cards
3. Stats bar: inline numbers like "24/7 · 500+ Jobs · 10yr"
4. Gallery: overlapping masonry, images break grid boundaries
5. Testimonials: editorial, not boxy — name large, quote small
6. CTA: full-bleed banner, type large, single button

## Motion
- Page load: stagger fade-up on all hero elements
- Scroll: sections slide in from bottom with opacity
- Hover: glow intensifies, cards lift 4px
- Number counters: count up on scroll-into-view
