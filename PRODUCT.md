# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Visitors to Mike Agoya's personal portfolio, many arriving from a link he shares (LinkedIn among them). Mike has not narrowed the audience further; treat it as open. The visitor's job: see what Mike is building right now, explore his other work, get a sense of the person, and reach him.

## Product Purpose

One scrolling page that leads with Mike's current project (Dream), then his other projects, then who he is, then what people who know him say. Success is a visitor who watches Dream, opens a live project, reads a story from someone who knows Mike, and copies his email address. Full requirements live in `PRD.md`, which wins over this file on detail.

## Positioning

A portfolio shown through moving work and other people's words rather than a biography: no intro bio, no section nav. The work plays on arrival, the Spotify pill shows what Mike is listening to, and the Friends section is real testimonials Mike approves.

## Capabilities and Constraints

- Public page order: Spotify pill, Dream, five projects (Navous, Kesi Yangu, Staines, Mshamba, LoreCode), About, Friends.
- Spotify Web API for now playing / last played; credentials server-side; the page must work when Spotify is unavailable. Empty and error copy is undecided.
- Testimonial form at its own shareable link; private, authenticated moderation page; publication enforced server-side. Hosting, auth and storage are undecided.
- Stack: Next.js 16 (App Router) + TypeScript + Tailwind v4. Old static site is kept under `legacy/`.

## Brand Commitments

- Copy never uses em-dashes.
- No pink.
- Project links shown only when they exist and resolve.
- The visual direction in `PRD.md` (charcoal scanned-paper ground, warm ivory lettering, Lora Italic headings with Lora Regular reading text, smoky glass reserved for the Spotify pill and player controls, rounded media) is pinned by Mike.
- Layout follows Mike's Excalidraw wireframe (four frames: opening, project grid, About, Friends).

## Evidence on Hand

- About portraits: `assets/about/{suited-portrait,window-portrait,reading,outdoors}.png` (served from `public/about/`). Photographer credits unconfirmed.
- Dream is unfinished. Until Mike supplies material, every reel, description, tech chip, link and testimonial is placeholder: reels are CC clips (Big Buck Bunny, Sintel, Jellyfish test clips, MDN CC0 flower) in `public/placeholder/reels/`, text is lorem ipsum. None of this may ship as if real.
- Not yet supplied: project reels, descriptions, technologies, live and repo URLs, contact email, final About copy, Ventures decision, testimonials.

## Product Principles

1. The work leads. Motion and footage carry the first impression; the interface recedes.
2. Earned trust over self-description. Other people's stories stand in for a bio.
3. Nothing fake ships. Placeholders are obvious; links appear only when real.
4. Calm under failure. A missing service or blocked autoplay never blocks the work.

## Accessibility & Inclusion

Keyboard operation throughout, visible focus, reduced-motion respected (ticker, reels, transitions), a pause control for automatic motion, accessible names for icon-only controls, live-region announcement for the email-copied toast.
