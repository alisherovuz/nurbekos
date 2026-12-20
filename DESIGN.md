# alisherov.com design

## World
Night and paper. The page opens at night on a painted workbench (a boy alone fixing a DVD player with one red wire), then turns to warm paper for the proof. One red, the wire, carries every accent: the hero word, the hand-drawn award rings, proof links and the primary button.

## Tokens (app/home/site.css, scoped under `.ns`)
- night `#0a1120`, night-2 `#121c31`, night-ink `#e9e4d8`, night-mute `#a7aebd`
- paper `#f2eee6`, paper-2 `#e8e2d6`, ink `#16171b`, mute `#565961`, line `#d6cfbf`
- wire `#d32f27`, wire-deep `#b3241d` (text on paper), hero wire word `#ff4a3d` (on night)
- Display: Schibsted Grotesk (`--font-display-ns`). Body: Onest (`--font-body-ns`). Hand notes: Caveat (`--font-hand`), only for polaroid captions, "Proof" and award rings. CV: Crimson Text.
- Easing `cubic-bezier(.16, 1, .3, 1)`; radius 12–20px on cards, 999px on buttons.

## Rules
- Every number on the site has a source link next to it. No number without proof.
- Real photos only, except the one painted hero (labelled as a painting in its alt text).
- Polaroids may tilt a few degrees; nothing else rotates.
- No eyebrow labels, numbered sections, gradient text, glass, side accent bars or emoji icons.
- Element resets live in `:where()` so class styles always win.
- Sticky hero needs `html`/`body` overflow visible (only `overflow-x: clip` on html).

## Data
`app/home/data.ts` is the single source: home (EN + UZ), /press, /for/<program>, /resume and the CV PDF (`npm run cv` prints /resume to public/cv.pdf with Playwright).
