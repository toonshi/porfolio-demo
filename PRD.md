# Mike’s portfolio

## Product intent

Give visitors an immediate look at what Mike is building, a way to explore his other work, and a sense of the person behind it. A visitor should be able to watch Dream, open a live project, read a story from someone who knows Mike, and copy his email address.

## Public page

Use one scrolling portfolio page. The shared testimonial form and private review page have their own direct links. The portfolio opens with the Spotify pill and Dream. Omit introductory biography and section navigation. Continue into Projects, About, and Friends in that order.

### Spotify

- Mike has Spotify Premium and will connect his account for the listening activity shown on the portfolio.
- Place one compact, fully rounded pill at the top. It scrolls away with the page.
- Use the Spotify Web API to display the current track title and artist. When playback stops, display the last played track. Keep current and last played states distinguishable in the expanded view.
- The design direction is a small stationary Spotify mark beside moving ivory text. Proposed ticker behavior is to scroll overflowing text right to left, with a stationary equivalent for reduced motion.
- Expand on hover, keyboard focus, or touch to reveal album art, the track title and artist, and a link that opens that track in Spotify. A first tap should allow a visitor to inspect the details before following the link.
- Keep Spotify credentials server-side. An unavailable music service must leave Dream accessible. The empty-history and service-error presentation still need a copy decision.

### Dream and the project grid

- Feature Dream once under the current-work heading. Lead with its title and a wide video reel, followed by technology chips, a detailed description, the live project link when available, and a GitHub link for a public repository.
- Follow with Navous, Kesi Yangu, Staines, Mshamba, and LoreCode in that order. Each gets a reel, title, technology chips, shorter description, and the same link rules. A project with only a public repository shows just GitHub.
- Use the three-column desktop wireframe as a starting point. Reflow cards on narrower screens while preserving their reading order. Keep titles, links, and descriptions reachable independently of video playback.
- All visible project reels autoplay muted and loop concurrently. Pause offscreen reels. Provide an understandable poster and play action when autoplay is unavailable.
- Activating a reel opens a larger, centered player over the page at its current playback position. Keep it within the viewport. Include play/pause, seeking, sound, and close controls. Open muted and let the visitor unmute. Pause background reels until the player closes, then resume the visible previews muted.
- Support keyboard operation, Escape to close, return focus to the originating reel, and preserve scroll position. Provide a pause mechanism for automatic motion and honor reduced-motion preferences.

### About and contact

Use alternating text and image sections on desktop. Keep each image with its corresponding story when stacked on mobile. The following is a content outline, pending Mike’s final wording.

| Section | Material |
| --- | --- |
| Career | Tech For Nonprofits and Natively AI. Writing at Techrift, Blockwisely, and DITA. Leadership and teaching with ICPHub Kenya and GDG Cooperative University. Confirm roles, contributions, and any volunteering details. |
| Ventures | Reserve the section in the outline. Its purpose and copy are open. Finance was exploratory and the proposed “Build with me” framing was declined. |
| Dreams & Passions | Mentorship, telling the best stories, and making solutions for Mike’s community. |
| Hobbies | Running and hiking, restaurants, and conversations. |

Four portrait photos are available for the alternating About layout. These placements are suggestions for the mockup.

| Section | Photo | Composition |
| --- | --- | --- |
| Career | [Suited portrait](assets/about/suited-portrait.png) | Front-facing outdoor portrait in a suit and tie. |
| Ventures | [Window portrait](assets/about/window-portrait.png) | Side profile looking out the window. Placement depends on the final Ventures copy. |
| Dreams & Passions | [Reading](assets/about/reading.png) | Profile with an open book. Preserve the book in the crop for the storytelling section. |
| Hobbies | [Outdoors](assets/about/outdoors.png) | Seated in the grass, a natural fit for running and hiking. |

The four PNGs identify Figma as the export software. Photographer credits are unconfirmed.

End About with an **Email me** button and copy icon. Activation copies Mike’s address and shows an “Email copied” toast after success. Announce success to assistive technology. If copying fails, expose the address for manual copying.

### Friends

- Use the public heading **Friends**. Initially display up to nine approved testimonials. Show **Show more** when additional approved cards exist. Keep the remaining cards accessible on the same page.
- Each card displays the contributor’s story, name, and role. Display a supplied photo and only the supplied social or portfolio links. Use Instagram, LinkedIn, and GitHub icons for those platforms and a globe for a portfolio. Give each icon a descriptive accessible name.
- Use a single form link Mike can share publicly, including on LinkedIn. Lead with the exact question **“What’s a moment from working, learning, or spending time with me that’s stuck with you?”**
- Require the response, name, and role. Offer an optional photo and separate optional Instagram, LinkedIn, GitHub, and portfolio fields. Explain before submission: “I’ll read your note before it appears on my portfolio.”
- Validate the submission, retain entered values on a recoverable error, and confirm successful receipt with “Thanks! Your note is waiting for review.” New submissions start pending.
- Give Mike an authenticated private page to preview the public card, approve or decline pending submissions, and unpublish a previously approved card. Enforce publication status on the server. Only approved cards and their associated content should be available through the public portfolio.

## Visual direction

Use a charcoal background with a rough scanned-paper texture, subtle uneven grain, warm ivory lettering, generous spacing, and rounded media. Keep texture clear of footage and photos. The supplied screenshot is a typography reference. Start with Lora Italic for expressive project and section headings and Lora Regular for upright reading text. Verify the pairing with a real Dream description and a full testimonial.

Let the reels, cover art, and photography supply color. Reserve smoky liquid glass for the Spotify pill and expanded playback controls. Give the pill a fine upper-edge highlight and a subtle tint from the cover art when expanded. Keep controls legible over bright footage. Use softly translucent matte chips, solid lettering, and generous corners on media. Try 24–32 px radii on large media as an initial visual value.

## Acceptance walkthrough

1. Open the page on desktop and mobile. The first impression is Dream, with the music pill above it. Scroll through the five other projects, About, and Friends in order.
2. Check Spotify during playback and after playback stops. Inspect the pill with pointer, touch, and keyboard and follow the correct track link.
3. Bring multiple reels into view. Verify concurrent muted playback, then open one mid-loop, seek, unmute, and dismiss it. Confirm focus, scroll position, and muted preview playback recover.
4. Check a project with a live site and public repository, one with a private repository, and one with only a public repository. Confirm only appropriate links appear.
5. Activate Email me and verify the clipboard value and toast. Test the fallback when clipboard access is unavailable.
6. Submit through the shared form with and without optional fields. Verify pending content stays private, approval publishes it, decline keeps it private, and unpublishing removes it. Verify an unauthenticated visitor cannot access moderation actions.
7. Check Friends with fewer than nine, exactly nine, and more than nine approved cards. Check the player, icons, form, toast, and ticker with keyboard and reduced-motion settings.

## Inputs before production

Mike has the visual assets and will supply the selected reels, images, project descriptions, technologies, live URLs, and public repository URLs. Also needed are the contact email, final About copy, and the Ventures decision. Confirm testimonial ordering, Spotify fallback copy, and responsive layouts during design review. Select hosting, authentication, storage, and Spotify integration details during implementation planning. The next design deliverable is a desktop and mobile opening-frame mockup using Dream’s own footage or a representative still.
