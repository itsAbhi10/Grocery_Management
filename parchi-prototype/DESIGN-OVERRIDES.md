# DESIGN-OVERRIDES.md
Use DESIGN.md (Starbucks-inspired structure) for layout rhythm, surface roles, pill buttons, radius, elevation and do/don't rules. These tokens override its colours and fonts.

## Colours (contrast ratios calculated)
- brand-green (primary, filled buttons, headings): #1B5E3F  (white text on it 7.7)
- brand-green-dark (feature bands, footer, admin sidebar): #123D2B  (white text 12.2, turmeric text 6.1)
- accent-turmeric (highlights, priority-slot badge, rewards moment only): #F2A900  (use dark text #1F2933 on it 7.3; NEVER white text on it, 2.0)
- canvas-cream (page background): #FFF8EC
- surface-white (cards): #FFFFFF
- ink (body text): #1F2933  (14.0 on cream)
- ink-muted: #5B6770  (5.5 on cream, 5.8 on white)
- mint-wash (success and info backgrounds): #E7F2EA  (ink on it 12.9)
- danger: #B42318 (white on it 6.6); danger-wash #FDECEA (danger text 5.8)
- warning-wash #FFF3D1 with text #8A5A00 (5.4)

## Type
- Display: Baloo 2 (Google Fonts, supports Devanagari). Text: Noto Sans.
- Load both with next/font. No proprietary fonts.

## Shape
- Buttons: full pill (radius 9999px), press scale 0.95 as in DESIGN.md.
- Cards: 12px radius. Inputs: 12px radius, 44px min height.

## Density
- Customer routes follow DESIGN.md spacing.
- Shop and admin routes: compact tables, 40px rows, sticky headers, dark-green sidebar, cream canvas. Same tokens, tighter spacing.

## Logo
Placeholder wordmark "parchi" in Baloo 2 plus a simple list-slip glyph drawn in SVG. No shopping-cart, scooter or map-pin icons as the logo.
