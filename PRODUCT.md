# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One site, four audiences, all weighted equally (confirmed):

- **Accelerator reviewers** (YC, Entrepreneur First / The Bridge, a16z speedrun, Iterative, Founders Inc). They open the link from an application form and decide in a couple of minutes whether Nurbek is a builder worth backing.
- **University and scholarship committees.** They look for impact, leadership and character behind the numbers.
- **Conference organizers.** They need a speaker bio, headshots and talk topics they can copy.
- **Hackathon organizers and judges.** They want proof he ships fast and wins.

Secondary: local partners, schools and his Telegram audience (2.8K subscribers), who read Uzbek.

## Product Purpose

A personal site for Nurbek Alisherov, a founder and AI builder from Namangan who now lives in Tashkent. It is the link he puts on every application. Success means each audience gets the proof it needs fast, believes the numbers, and gets in touch.

## Positioning

Two things together (confirmed), which a neighbouring profile could not truthfully copy:

1. **He ships to millions with no ads.** EduGrants is used by 300K+ students. Archa reached 6M+ players in 10 days with 0 so'm on ads and was sold. Empira has 30 paying teachers.
2. **He builds the ecosystem around the products**, not only the products: Startup Ambassadors (Youth Affairs Agency), INNO Technopark youth path, BMU AI Club, Digital Generation camps, StartUpper.

## Operating Context

- Opened from application forms, emails, LinkedIn and Telegram, often on a phone.
- Reviewers skim; committees read; organizers copy and paste.
- The existing site has an admin panel with visitor analytics and a contact inbox that goes to his Telegram. Keep both.

## Capabilities and Constraints

- Stack: Next.js 15 (app router), TypeScript, deployed on Livops from branch `v6`. The persistent data folder is `DATA_DIR`.
- Languages: **English and Uzbek** (confirmed).
- Planned capabilities (confirmed "fix everything"):
  - **Receipts on every number:** each number links to its proof.
  - **Per-application pages** (`/for/<program>`) whose opens are recorded in the admin panel.
  - **CV generated from the same data as the site**, so numbers never disagree.
  - **Speaker / press kit:** short and long bio, headshots, talk topics.
- Old nurbekOS links redirect to sections. Keep `/cv` and `/cv.pdf` working.

## Brand Commitments

- Name: Nurbek Alisherov. Handle: @uzalisherov (Telegram, LinkedIn).
- Voice: lowercase-casual on Telegram, plain and warm on the site. Self-aware ("Sometimes it blows up, sometimes it breaks. Usually both ;)"). No corporate filler.
- Origin story (his own copy): he took radios, printers and computers apart as a kid (no grandpa: that part of the old site was not true); the DVD player with one loose wire ("I fixed it, the red light came on"); Windows XP as his first computer; a village in Namangan; the team's "garage" in a mahalla with a seller-less shop; the family apple orchard.

## Evidence on Hand

- Numbers confirmed by Nurbek (latest Telegram/LinkedIn are the truth): EduGrants 300K+ students; Archa 6M+ players, 0 so'm on ads, sold for $10K after 10 days; Empira 30 paying teachers, Startup Garage, 1st in the EdTech track of the National AI Hackathon; MentorGo 3,000+ users, 57 mentors, 200+ sessions a month, $1M+ in scholarships won by users, 1st of 25 at IT Park Startup Day; President Tech Award 2026, 3rd place, $50K; 100M UZS grant (Specialized Schools Agency); Mirzo Ulug'bek Vorislari republic winner (top 35 of 48,000+); LaunchX 99% scholarship; NYU Abu Dhabi pre-college; Top 100 Students of Uzbekistan; 10+ hackathon wins; Atlon 500+ participants in 12 cities; Digital Generation 350+ students across 4 camps; Lumora 15 competitions with 1,000+ students; IELTS 7.0.
- Photos: `public/profile/nurbek-alisherov.jpg`, `public/media/site/*` (stage, talk, mentoring, expo, team, award photos), and the photo archive under `public/media/` (achievements, projects, events).
- Logos for each project in `public/media/site/`.
- Absent, never fabricate: testimonials, press quotes, investor names, revenue beyond what is stated, and his date of birth.
- Open: which project won the President Tech Award; whether Startup Ambassadors is current or past.

## Product Principles

1. **Proof before adjectives.** Every claim carries a number, and every number carries a receipt.
2. **One source of truth.** The site, the CV and the application pages read from the same data.
3. **His story, not a template.** The look comes from his real world (Namangan, the repaired DVD player, XP, the orchard), never from a generic founder portfolio.
4. **Fast for skimmers, deep for readers.** A reviewer gets it in one screen; a committee can go deeper.

## Accessibility & Inclusion

Must work on low-end Android phones on slow connections (much of his audience is in the regions). Readable in English and Uzbek Latin, including o‘ and g‘.
