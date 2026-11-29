---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home (public portfolio page)

Scope: `app/page.tsx`, the single scrolling public page. Mode: **Experience** (the work leads from the first viewport). Build path: code-led (no image generation on this machine).

Audience and job: see PRODUCT.md. Requirements: PRD.md. Layout: Mike's Excalidraw wireframe, transcribed below. Every reel, description, chip, link and testimonial is placeholder (lorem ipsum, CC stock clips) until Mike supplies the real thing.

## Direction contract

THESIS: A dark sheet of rough paper with Mike's work playing on it. The page refuses the developer-portfolio default (hero bio, nav bar, skill bars, equal icon cards). Footage and photographs are the only colour; everything Mike says is set in ivory Lora on charcoal.

OWN-WORLD: Warm charcoal ground (#1b1a18) with a scanned-paper grain that never touches media. Warm ivory ink (#efe7d6) in two voices: Lora Italic for every heading and title, Lora Regular for reading text. Media gets 24 to 32px corners and a 1px white 10% outline. Matte translucent chips. Smoky liquid glass only on the Spotify pill and the player controls. One solid ivory button per section (Email me, Show more). No other accent colour, apart from Spotify's own green mark.

STORY: The visitor sees what Mike is listening to and what he is building before reading a word about him. They scroll through five more projects, meet Mike in four short stories with portraits, copy his email, then read what friends say.

FIRST VIEWPORT: The Spotify pill sits centred about 24px from the top. Under it, centred: "What I'm working on rn" in italic at section scale. Then the Dream card, centred, max 960px wide: a cinematic reel (2.4:1 on desktop, 16:9 on mobile) playing muted, with the Dream title (italic, display scale), chips, the description and links underneath. At 1440x900 the reel and the Dream title are both above the fold.

FORM: Pinned by the brief and wireframe (PRD.md visual direction plus Mike's Excalidraw frames). A roll was run afterwards only to record a reference; the pinned direction beats it. seed:beba247473e133ef

Signature interaction (revised after Mike's review: the morph read as jarring): the centred player opens on the reel's current frame with a small scale and fade (from 96%, 200ms, ease-out `cubic-bezier(0.33, 1, 0.68, 1)`; exit 150ms to 98%), instant under reduced motion. Second signature: the Spotify pill morphs into its card as one surface that really changes width and height (Vaul's curve, 500/400ms), its content laid out at final size and fading in from 95%, per Mike. Motion grammar: one ease-out, 150/200/300ms, exits shorter and softer than enters, never two layers cross-fading. Nothing animates on page load except the reels themselves and the ticker.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Wireframe (Excalidraw, transcribed)

1. Opening frame: pill (445x62) centred at top, heading "What I'm working on rn" centred, one large card (about 63% of the frame width) holding a very wide media box (about 3:1), a row of three chips, then four lines of description.
2. Project grid: 3 columns x 2 rows of tall cards (307x450). Each card has media at the top (about 4:3, inset by the card padding), a row of three chips, then four lines of text.
3. About: alternating rows. Text on the left with the image on the right, then image on the left with text on the right. Ends with a wide centred button (PRD label: **Email me**, with a copy icon).
4. Friends: heading "Friends" centred with a short hairline rule under it. A 3 x 2 grid of cards (253x327): square photo, a short name/role line, three lines of story, three small social icons.

## Modular system (build to this)

Tokens live in `app/globals.css` (`@theme inline`). Never hard-code colours or radii in components; use the Tailwind utilities those tokens generate.

| Token | Utility | Use |
| --- | --- | --- |
| `--paper` #1b1a18 | `bg-paper` | page ground |
| `--paper-raised` ivory 3.5% over paper | `bg-raised` | card surfaces |
| `--ink` #efe7d6 | `text-ink` | headings, body |
| `--ink-muted` #b8b0a1 | `text-ink-muted` | secondary text (at least 4.5:1 on paper) |
| `--ink-faint` #8f897d | `text-ink-faint` | meta at 14px or larger only |
| `--rule` ivory 14% | `border-rule` | hairlines inside groups |
| `--chip` ivory 7% | `bg-chip` | matte chips |
| `--glass` | `.glass` class | pill and player controls only |
| radius | `rounded-media` 28px, `rounded-card` 36px (= 28 + 8 padding), `rounded-thumb` 20px, `rounded-pill` 9999px | concentric: outer = inner + padding |
| type | `font-serif` (Lora); `.t-display`, `.t-section`, `.t-title`, `.t-body`, `.t-small` | italic headings via `italic` |
| motion | `ease-out` (cubic-bezier(0.33, 1, 0.68, 1)), `--dur-fast` 150ms, `--dur-mid` 200ms, `--dur-slow` 300ms | |

Primitives in `components/ui/` (already built; reuse, don't fork): `Chip`, `Button` (variants `solid` and `quiet`, renders `<a>` when `href` is set, press scale 0.96), `IconLink` (44px hit area, required `label`), `SectionHeading` (centred italic h2 with an optional rule), brand icons in `components/icons/brands.tsx`, UI icons from `lucide-react` at stroke 1.5.

Feature modules, one folder each, each self-contained:

- `components/spotify/`: `SpotifyPill` (client) plus `app/api/spotify/now-playing/route.ts`. Mock data when Spotify env vars are absent.
- `components/reels/`: `ReelProvider` (registry, pause-all, motion pause, player state), `Reel` (autoplay muted loop, pauses offscreen, poster plus play action when autoplay fails), `ReelPlayer` (modal dialog with play/pause, seek, sound and close; Esc; focus return), `MotionToggle`.
- `components/projects/`: `ProjectFeature` (Dream), `ProjectCard`, `ProjectLinks` (link rules).
- `components/about/`: `AboutRow`, `EmailButton` (copy, toast, fallback).
- `components/friends/`: `FriendsSection` (9 then Show more), `FriendCard`.

Content lives in `lib/content/*.ts` (typed, placeholder-flagged). Components never inline copy.

## Open decisions

Spotify empty and error copy, the Ventures copy, testimonial ordering, the final email address, and the testimonial backend (form, moderation, auth, storage).
