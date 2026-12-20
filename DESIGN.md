# alisherov.com design

<!-- impeccable:design-map -->
Rules:
- Every number on the site has a source link next to it.
- Real photos only, except the one painted hero (labelled as a painting in its alt text).
- Polaroids may tilt a few degrees; nothing else rotates.
- No eyebrow labels, numbered sections, gradient text, glass, side accent bars or emoji icons.
- Element resets live in `:where()` so class styles always win.
- Sticky hero needs `html`/`body` overflow visible (only `overflow-x: clip` on html).
Components (6): Hero, The wire, Featured row, Collection, Polaroid, Buttons
Map: app/home/data.ts
Full: .impeccable/design-full.md (read a section when you need its detail)

## Colors
Night `#0a1120` (hero, text `#e9e4d8`); paper `#f2eee6` / `#e8e2d6` (text `#16171b`, mute `#565961`, rules `#d6cfbf`). One accent, the wire: `#d32f27`, `#b3241d` on paper, `#ff4a3d` on night.

## Typography
Schibsted Grotesk display (650–750, to -0.04em); Onest body 17px/1.6; Caveat hand only for captions, rings and "follow the wire"; Crimson Text for the CV.

## Components
Hero (dark room, the LED lights the scene), the wire, featured row, collection, polaroid, pill buttons. Detail in the full file.
