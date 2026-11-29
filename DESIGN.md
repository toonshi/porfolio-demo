---
name: Mike Agoya
description: A dark sheet of rough paper with Mike's work playing on it.
colors:
  ink: "#efe7d6"
  ink-muted: "#b8b0a1"
  ink-faint: "#8f897d"
  paper: "#1b1a18"
  paper-deep: "#141311"
  paper-raised: "rgb(239 231 214 / 0.035)"
  chip: "rgb(239 231 214 / 0.07)"
  chip-hover: "rgb(239 231 214 / 0.12)"
  rule: "rgb(239 231 214 / 0.14)"
  media-outline: "rgb(255 255 255 / 0.1)"
  glass-smoke: "#161513"
typography:
  display:
    fontFamily: "Lora, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.4rem + 3.6vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Lora, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.9vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Lora, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.4rem, 1.2rem + 0.6vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "-0.008em"
  body:
    fontFamily: "Lora, Iowan Old Style, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontFamily: "Lora, Iowan Old Style, Georgia, serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Lora, Iowan Old Style, Georgia, serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  media: "28px"
  card: "36px"
  pill: "9999px"
spacing:
  inset: "8px"
  gap-sm: "16px"
  gap-md: "20px"
  gap-lg: "24px"
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  section-gap: "clamp(6rem, 12vw, 10rem)"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body-small}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "#fff8ea"
    textColor: "{colors.paper}"
  button-quiet:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.chip-hover}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "32px"
  card:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.card}"
    padding: "{spacing.inset}"
  card-feature:
    backgroundColor: "{colors.paper-raised}"
    rounded: "{rounded.card}"
    padding: "{spacing.inset}"
    width: "960px"
  media-frame:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.media}"
  icon-link:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    size: "36px"
  icon-link-hover:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink}"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body-small}"
    rounded: "{rounded.pill}"
    padding: "0 20px 0 16px"
    height: "44px"
  spotify-pill:
    textColor: "{colors.ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.pill}"
    height: "44px"
    width: "320px"
  glass-control:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: Mike Agoya

## Overview

**Creative North Star: "The Charcoal Sheet"**

The page is one dark sheet of rough paper, and Mike's work plays on it. The ground is a warm charcoal with two scanned-paper grains blended into it; everything Mike says is lettered on that sheet in warm ivory Lora, italic for anything that names something and upright for anything to be read. Colour does not belong to the interface. It arrives with the footage, the album art and the photographs, which sit above the grain as opaque, softly rounded frames, as if pinned onto the paper rather than printed into it.

The system is quiet so the media can be loud. There is no navigation bar, no accent hue and no bold weight; hierarchy comes from scale and from the italic voice. Grouping is done with a faint ivory veil (a card is the paper lifted by 3.5% ivory), never with a border or a shadow. The one exception to the matte world is a smoky liquid glass, reserved for the controls that sit over or near moving media: the Spotify pill, the reel player's control bar and the motion toggle.

Density is generous and cinematic. Sections sit a full screen-height apart on desktop, the featured reel is a 2.4:1 letterbox, and corners are large and concentric. Motion is reserved for the media itself, a slow ticker, and state changes that ease out briefly (a small scale and fade, 150 to 300ms); nothing animates on page load except the reels and the ticker.

**Key Characteristics:**
- Warm charcoal paper ground with a real scanned grain that never touches media.
- One ink colour (warm ivory) in three strengths; no UI accent hue.
- Lora only: italic for headings, titles and names; regular for reading text; weight 400 throughout.
- Media in 28px frames with a 1px white 10% inner outline; cards in 36px tonal veils with an 8px inset.
- Every interactive control is a pill.
- Smoky glass only on media and playback controls.

## Colors

A monochrome warm-ivory-on-charcoal palette where footage, cover art and photographs supply every hue.

### Primary
- **Warm Ivory Ink** (`ink`): the single ink. Headings, titles, friends' testimonial text, primary icon colour, the focus outline, text selection, and the one solid button fill per section. Inverted (ivory fill, charcoal text) it is the only "accent" the system has.

### Secondary

### Neutral
- **Charcoal Paper** (`paper`): the page ground, the browser theme colour, and the text colour on ivory fills.
- **Deep Charcoal** (`paper-deep`): the backing colour inside media frames, seen only while footage or photographs load.
- **Raised Veil** (`paper-raised`, ivory at 3.5%): card surfaces. Reads as the same paper lifted slightly, not as a new material.
- **Muted Ivory** (`ink-muted`): Mike's own reading text (project descriptions, About stories), secondary lines, idle icon links. About 8:1 on paper.
- **Faint Ivory** (`ink-faint`): meta only (friend roles, Spotify timestamps, separators), at 14px or larger, on paper or raised surfaces only (5.0:1 on paper, 4.6:1 on a card).
- **Chip Veil** (`chip`, ivory at 7%) and **Chip Veil, Pressed** (`chip-hover`, ivory at 12%): matte chips, quiet buttons, icon-link hover, the reveal-email field, skeleton bars.
- **Hairline** (`rule`, ivory at 14%): the short rule under the Friends heading and link underlines at rest.
- **Media Outline** (`media-outline`, white at 10%): the 1px inner outline that edges every media frame against the dark ground.
- **Glass Smoke** (`glass-smoke`): the neutral tint inside the smoky glass; when the Spotify pill expands it switches to Spotify's #191414 and mixes in 42% of the cover art's average colour (Spotify's guidelines allow a background taken from the artwork).

### Named Rules
**The Footage Is the Colour Rule.** The interface has no hue of its own. Colour on the page comes only from reels, cover art and photographs. A new surface that needs emphasis gets scale, italic or the ivory fill, never a new colour.

**The One Ivory Fill Rule.** Each section carries at most one solid ivory button (Live site on Dream, Email me, Show more). Every other action is a quiet chip-veil pill.

**The Grain Never Touches Media Rule.** The paper texture lives on the page behind all content (two high-passed CC0 scans, `hard-light`, 34% and 40% opacity, scrolling with the page). Media frames are opaque and sit above it; text and veil surfaces let it show through.

## Typography

**Display Font:** Lora Italic (with Iowan Old Style, Georgia, serif)
**Body Font:** Lora Regular (with Iowan Old Style, Georgia, serif)

**Character:** One serif family in two voices. The italic is expressive and handwritten-adjacent, used for anything that names something; the upright is calm and bookish, used for anything to be read. Lora is loaded via `next/font` at 400 (and 500, currently unused), normal and italic.

### Hierarchy
- **Display** (italic 400, clamp 40 to 76px, line-height 1.02, -0.02em): the featured project's title (Dream) only.
- **Headline** (italic 400, clamp 28 to 44px, line-height 1.12, -0.012em): centred section headings ("What I'm working on rn", "Other projects", "About", "Friends").
- **Title** (italic 400, clamp 22.4 to 28px, line-height 1.18, -0.008em): project card titles and About story headings (About headings step up to 32px from md).
- **Body** (regular 400, 17px, line-height 1.65, `text-wrap: pretty`): descriptions, About stories, testimonials. Capped at 60 to 65ch.
- **Body Small** (regular 400, 15px, line-height 1.55): card descriptions, roles, button and toast labels, player timestamps (tabular figures).
- **Label** (regular 400, 14px, line-height 1): chips and the Spotify status line.

Headings use `text-wrap: balance`. Nothing is uppercase, letterspaced, or bold.

### Named Rules
**The Two Voices Rule.** Italic names, regular reads. Every heading, title, person's name and track title is italic; every sentence meant to be read is upright. Weight never changes; hierarchy is scale plus voice.

**The Their Words in Full Ink Rule.** Friends' testimonials are set in full ivory ink; Mike's own descriptions and stories are set in muted ivory. Other people's words carry more weight on the page than his.

## Layout

A single centred column with no navigation. Content sits in a shell of max 1180px with a fluid side gutter (16 to 40px). Sections are separated by a fluid section gap (96 to 160px), and the page ends with the same gap.

- **Opening frame:** the Spotify pill centred 24px from the top; the section heading 40px below (56px from sm); the Dream card centred at max 960px. The reel is 16:9 on phones and 2.4:1 from md, so at 1440x900 the reel and the Dream title are both above the fold. From md, the text under the reel splits 5:7 (title, chips and links left; description right).
- **Project grid:** one column, two from sm (640px), three from lg (1024px) on a six-track grid so a short last row centres instead of leaving a hole. Gaps step 16, 20, 24px. Cards stretch to equal height and pin their links to the bottom.
- **About:** alternating rows on a 12-column grid from md (768px). Photos (4:5) alternate sides and alternate between wide (6 columns) and narrow (5 columns), with text centred, settled low or set high against them, so the column reads composed rather than stamped. On phones each row stacks heading, photo, text. Rows are 72 to 136px apart; the email button follows, centred, 26rem wide from sm and full width on phones.
- **Friends:** a centred headline with a 96px hairline under it, then a 1/2/3-column grid with the same gaps as the projects, nine cards before Show more. On phones a card becomes a compact row: a 56px portrait beside the name, the story full width below.
- **Fixed layer:** the motion toggle sits bottom right inside the safe area; the copy toast rises at bottom centre, clear of it.

## Elevation & Depth

Flat by default, tonal for grouping, and lifted only for things that float over the page or over footage. Cards and chips have no shadows and no borders; they are ivory veils on the paper. Media frames are edged by a 1px inner outline instead of a shadow. Real shadows appear only on the smoky glass controls, the toast, and the play badge that sits on top of a reel, where they keep controls legible over bright footage.

### Shadow Vocabulary
- **Smoky glass** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.16), inset 0 0 0 1px rgb(255 255 255 / 0.06), 0 10px 30px -8px rgb(0 0 0 / 0.55), 0 2px 6px rgb(0 0 0 / 0.3)`, over `backdrop-filter: blur(20px) saturate(1.4)` and a top-lit gradient): the Spotify pill, the player control bar, the motion toggle.
- **Floating pill** (`box-shadow: 0 12px 32px -12px rgb(0 0 0 / 0.7), 0 2px 6px rgb(0 0 0 / 0.3)`): the email-copied toast.
- **Play badge** (`box-shadow: 0 8px 24px -6px rgb(0 0 0 / 0.5)`): the 64px play button over a paused or blocked reel, on paper at 75%.

### Named Rules
**The Rationed Glass Rule.** Smoky glass belongs to playback and music controls that sit over or beside moving media: the Spotify pill, the player controls, and the motion toggle. Cards, chips, buttons and sections never get glass.

**The Veil, Not Border Rule.** Groups are defined by the 3.5% ivory veil. Hairlines are for a single rule under a heading and for underlines, not for outlining cards.

## Shapes

Large, soft, concentric corners. Media frames take 28px, the card that holds them takes 36px (28px plus the 8px inset), so the inner and outer curves run parallel. The Spotify pill follows the same law the other way round: Spotify fixes cover art at 8px corners, so the expanded panel's padding is the pill's half-height minus that (22 - 8 = 14px). Every interactive control (buttons, chips, icon links, the pill, the toast, the glass controls, the email field) is a full pill. On phones the friend portrait shrinks to a 56px square with tighter corners. Focus outlines are 2px ivory at a 3px offset and follow each element's own radius.

**The Concentric Corner Rule.** An outer radius equals the inner radius plus the padding between them. A new container around media is 36px if it insets by 8px; nothing nested uses a radius that fights its parent.

## Components

### Buttons
Soft, typographic pills; one loud, the rest quiet.
- **Shape:** full pill, at least 44px tall, 20px side padding, 18px icons with an 8px gap.
- **Solid:** ivory fill with charcoal text. Hover lifts to a warmer, lighter ivory. One per section.
- **Quiet:** chip veil with ivory text; hover deepens the veil to 12%.
- **Press:** scales to 0.96 over 150ms on the swift curve (can be disabled per instance).
- **Large variant:** the Email me button is 56px tall with 17px text; its copy icon cross-fades to a check (opacity, scale 0.25 to 1, blur 4px to 0, 300ms).
- **Links:** "Live site" carries a trailing up-right arrow; "GitHub" a leading brand mark. They render only when the destination exists.

### Chips
- **Style:** matte chip veil (ivory 7%), ivory 14px text, 32px tall, 14px side padding, full pill.
- **State:** static labels only, never interactive. Rows wrap with an 8px gap.

### Cards / Containers
- **Corner Style:** 36px.
- **Background:** the raised veil (ivory 3.5%) on paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** none.
- **Internal Padding:** 8px around the media, then 12 to 32px around the text depending on card size (feature card 16/24/32px by breakpoint; grid cards 12 to 16px).

### Media Frame (signature)
Every reel, portrait and album cover sits in the same frame: 28px corners (14px in the pill), clipped, deep-charcoal backing, a 1px white 10% inner outline, and isolated above the paper grain. Reels autoplay muted while on screen, pause offscreen, when motion is paused or when the player is open, and scale to 1.015 on hover. A play badge appears when autoplay is refused or motion is paused; an expand hint appears on hover or focus while playing.

### Reel Player (signature)
A modal dialog over paper at 90%. The centred 16:9 player opens on the reel's current frame with a small scale and fade: from 96% and transparent over 200ms on the ease-out, and out to 98% over 150ms. Under reduced motion it swaps instantly. There is no morph and no layered cross-fade. Below the frame on phones and floating over its bottom edge from sm, a glass pill holds play/pause, tabular timestamps, a 4px ivory seek track with a 14px thumb, sound and close, each a 44px pill target.

### Spotify Pill (signature)
A 44px smoky-glass pill (up to 320px wide), centred at the top. Collapsed, it shows Spotify's official white icon (22px) and the track and artist, which scroll as a seamless ticker at 30px per second only when they overflow. Expanded, the pill morphs into a vertical card up to 384px wide (a Base UI popover placed exactly over the pill). One surface really changes size: its width and height transition from the pill's to the card's on Vaul's curve `cubic-bezier(0.32, 0.72, 0, 1)` (500ms open, 400ms close), so its 1px edge, top highlight and shadow travel with the shape. The card's content is laid out at its final size from the first frame: the pill's row fades and scales to 95% as the content fades in from 95% with a 4px blur. The glass tint moves from Spotify's #191414 to 42% of the cover colour. Closing reverses; when the shrink lands, the real pill reappears and the card unmounts in the same frame. It is all CSS transitions, so a change of mind mid-way reverses smoothly. Under reduced motion it swaps instantly. The pill and card share a denser Spotify glass (88% tint, 24px blur, 1px white 9% edge, fine top highlight, deep shadow) so they stand off the paper, and the artist is set in ink-muted under the ink title. The card holds a header with Spotify's white icon (22px, in exactly the pill's icon position, so it holds still through the morph) and, only for a track that has stopped, how long ago it played ("14 minutes ago"); a playing track needs no label, then the cover art as large as the card allows (up to 356px square), the full italic track title and artist (never truncated), and the full title and artist. The cover and title together are the link to the track (no separate button; Spotify requires its metadata to link back), while the glass takes on the cover's colour.

It follows Spotify's design guidelines (developer.spotify.com/documentation/design):
- **Cover art** is square, uncropped (object-contain), with 8px corners and nothing over it: no outline, overlay or blur.
- **The icon** is the official white file, unaltered, at 22px (minimum 21px), with half-icon-height clear space. It is icon only, no wordmark, by Mike's choice: the guidelines prefer the full logo where there is room and allow the icon alone once the brand is established.
- **Track metadata** always stays viewable in full.
- **The link** back to Spotify is the cover and title themselves (screen readers hear "Listen on Spotify, opens in a new tab"), and nothing implies Spotify endorses the page.

Loading, empty and error states are the same pill, calm and inert.

### Inputs / Fields
One field exists: when clipboard copy fails, the address appears in a read-only 48px pill on the chip veil, centred, focused and selected, with a mailto link under it.

### Icon Links
- **Style:** 36px pill with a 44px hit area, idle in muted ivory; 18 to 20px icons (brand marks or Lucide at stroke 1.5).
- **Hover:** chip veil fill and full ivory, 150ms.
- Every icon-only control carries an accessible name.

### Section Heading
Centred italic headline; optionally a 96px hairline 20px beneath it (Friends only).

### Toast
A solid ivory pill (44px, 15px text, check icon) fixed bottom centre. Rendered by Sonner (unstyled, so the pill is ours), which also announces it to screen readers. Sonner owns its enter and exit.

## Do's and Don'ts

### Do:
- **Do** use the theme tokens (`paper`, `ink`, `ink-muted`, `ink-faint`, `chip`, `rule`, radii, durations) through their utilities; components never hard-code a colour or radius.
- **Do** set every heading, title and name in Lora Italic and every readable sentence in Lora Regular, at weight 400.
- **Do** put all footage and portraits in the media frame: 28px corners, 1px white 10% inner outline, opaque, above the grain. Spotify cover art is the exception: 8px corners, no outline, uncropped, per Spotify's rules.
- **Do** keep corners concentric: a container that insets media by 8px takes 36px.
- **Do** make every control a pill with at least a 44px hit area and an accessible name.
- **Do** move things with the one ease-out `cubic-bezier(0.33, 1, 0.68, 1)` (shape changes like the Spotify morph use Vaul's `cubic-bezier(0.32, 0.72, 0, 1)`), or for colour and icon swaps the swift curve `cubic-bezier(0.2, 0, 0, 1)`, at 150, 200 or 300ms. Make exits shorter and softer than enters, use a small scale and fade (never a morph or two layers fading over each other), and stop everything that moves on its own for reduced motion or the motion toggle.
- **Do** keep faint ivory to meta text at 14px or larger.

### Don't:
- **Don't** introduce a UI accent hue; the footage is the colour. No pink, ever.
- **Don't** let the paper texture sit over footage or photographs.
- **Don't** put smoky glass on cards, chips, buttons or section backgrounds; it is for the Spotify pill and playback controls only.
- **Don't** outline or shadow cards; group with the raised veil.
- **Don't** place more than one solid ivory button in a section.
- **Don't** make chips interactive.
- **Don't** use bold weights, uppercase labels or letterspaced eyebrows; hierarchy is scale and italic.
- **Don't** add a navigation bar or animate anything on page load other than the reels and the ticker.
