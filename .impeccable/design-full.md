# alisherov.com design

## World
Night and paper. The page opens in a dark room: a painted boy has just reconnected one red wire, and the DVD player's red light comes on and lights his face. Then it turns to warm paper for the proof. One red, the wire, carries every accent: the hero word, the hand-drawn award rings, proof links and the primary button.

## Colors
- Night (hero, Ask): `--night #0a1120`, `--night-2 #121c31`, text `--night-ink #e9e4d8`, secondary `--night-mute #a7aebd`.
- Paper (everything else): `--paper #f2eee6`, `--paper-2 #e8e2d6`, text `--ink #16171b`, secondary `--mute #565961`, rules `--line #d6cfbf`.
- The wire (the only accent): `--wire #d32f27`, `--wire-deep #b3241d` for text and links on paper, `#ff4a3d` on night.

## Typography
- Display: Schibsted Grotesk (`--font-display-ns`), 650–750 weight, tracking down to -0.04em, headings balanced.
- Body: Onest (`--font-body-ns`), 17px, line-height 1.6.
- Hand: Caveat (`--font-hand`), only for polaroid captions, "Proof", award rings and "follow the wire".
- CV: Crimson Text, small-caps name, uppercase section rules.

## Components
- **Hero:** sticky painted scene (`hero.webp` 2400px, `hero-m.webp` under 700px). On load the room is dark and "wire" is unlit; the LED flickers, then its red light spreads out from the LED (`--lx`/`--ly` pin it to the picture, `--r` grows the mask). Scroll zooms toward the face and brings in the second line. Reduced motion and no-JS show it lit.
- **The wire:** a red wire fades in from the scene in the hero's lower-left, loops, and drops off the screen ("follow the wire"). It runs down the page margin from the intro to "Ask me anything.", drawing itself with scroll, and passes a red light beside each section title (Things I built, Everything else, Moments, Ask) that comes on as the wire reaches it. Reduced motion: drawn and lit.
- **Featured row:** live screenshot, name, role, one big number with its label, a line, then "Proof" links.
- **Collection:** grouped by year, filter chips, hand-drawn red ellipse around award results.
- **Polaroid:** white frame, slight tilt, hand caption.
- **Buttons:** pill; outline (`ns-btn-line`) or red filled (`ns-btn-wire`) for the main action.
- Easing `cubic-bezier(.16, 1, .3, 1)`; radius 12–20px on cards, 999px on buttons.

## Rules
- Every number on the site has a source link next to it. No number without proof.
- Real photos only, except the one painted hero (labelled as a painting in its alt text).
- Polaroids may tilt a few degrees; nothing else rotates.
- No eyebrow labels, numbered sections, gradient text, glass, side accent bars or emoji icons.
- Element resets live in `:where()` so class styles always win.
- Sticky hero needs `html`/`body` overflow visible (only `overflow-x: clip` on html).

## Data
`app/home/data.ts` is the single source: home (EN + UZ), /for/<program>, /resume and the CV PDF (`npm run cv` prints /resume to public/cv.pdf with Playwright).
