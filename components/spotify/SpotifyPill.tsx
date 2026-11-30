"use client";

import "./spotify.css";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { Popover } from "@base-ui/react/popover";
import { Music2 } from "lucide-react";
import type { NowPlaying, Track } from "@/lib/content/types";
import { useCoverColour, useNowPlaying, useStillMotion } from "./hooks";
import { Ticker } from "./Ticker";

// COPY PENDING: Mike has not decided the empty and error copy (PRD, Spotify).
const EMPTY_COPY = "Not listening right now";
// COPY PENDING
const ERROR_COPY = "Spotify is unavailable";

type Listening = Extract<NowPlaying, { status: "playing" | "recent" }>;

const HOVER_OPEN_MS = 40;
const HOVER_CLOSE_MS = 100;

const quietSurface = "spotify-glass relative flex h-full items-center gap-2.5 rounded-(--pill-r) pr-5 pl-3.5";

/*
  Spotify brand rules (developer.spotify.com/documentation/design):
  the green logo is only for pure black or white grounds, so on this smoky glass
  we use the official white icon, unaltered (never recoloured or dimmed), at
  22px (min 21px) with half its height as clear space. Icon only, no wordmark
  (Mike's call): the guidelines prefer the full logo where there is room and
  allow the icon alone once the Spotify brand is established.
*/
function Mark() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/spotify-icon-white.svg" alt="" aria-hidden width={22} height={22} className="size-[22px] shrink-0" />
  );
}

/** "14 minutes ago", "yesterday". */
function relativeTime(iso: string, now: number) {
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return "";
  const s = Math.round((then - now) / 1000);
  if (s > -60) return "just now";
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const m = Math.round(s / 60);
  if (m > -60) return rtf.format(m, "minute");
  const h = Math.round(m / 60);
  if (h > -24) return rtf.format(h, "hour");
  return rtf.format(Math.round(h / 24), "day");
}

/** Loading, empty and error: the same pill, calm and not interactive. */
function QuietPill({ data }: { data: NowPlaying | null }) {
  const loading = data === null;
  return (
    <div className="spotify-pill relative z-30 h-(--pill-h) w-(--pill-w)" aria-busy={loading || undefined}>
      <div className={quietSurface}>
          <Mark />
          {loading ? (
            <>
              <span aria-hidden className="spotify-skeleton block h-2 w-40 max-w-full rounded-pill bg-chip-hover" />
              <span className="sr-only">Loading what Mike is listening to on Spotify</span>
            </>
          ) : (
            <span className="truncate text-[0.9375rem] leading-none text-ink-muted">
              <span className="sr-only">Spotify: </span>
              {data.status === "empty" ? EMPTY_COPY : ERROR_COPY}
            </span>
          )}
      </div>
    </div>
  );
}

/**
 * Cover art exactly as Spotify serves it: square, never cropped (object-contain),
 * 8px corners (Spotify's radius for large displays), no outline, overlay or blur.
 */
function Cover({ track, decorative = false }: { track: Track; decorative?: boolean }) {
  const [failed, setFailed] = useState<string | null>(null);
  const cls = "absolute inset-0 size-full overflow-hidden";
  if (!track.albumArt || failed === track.albumArt) {
    return (
      <span aria-hidden className={`${cls} flex items-center justify-center bg-chip text-ink-faint`}>
        <Music2 strokeWidth={1.5} className="size-6" />
      </span>
    );
  }
  return (
    // Plain <img>: cover art comes from i.scdn.co and needs no remotePatterns config.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={track.albumArt}
      alt={decorative ? "" : `Cover art for ${track.title} by ${track.artists}`}
      width={640}
      height={640}
      decoding="async"
      onError={() => setFailed(track.albumArt)}
      className={`${cls} object-contain`}
    />
  );
}

/**
 * Playing needs no label: the cover and title already say it. Only a past
 * track says something, and it says when. (Screen readers get both states in
 * words via the card's description.)
 */
/*
  The morph. One surface really changes size: the card (Base UI's popup) sits
  over the pill at the pill's exact width and height, then its width and height
  transition to the card's (Vaul's curve, see spotify.css), so its border,
  highlight and shadow travel with the shape. The card's content is laid out at
  its final size from the start and only fades and settles in. Everything is a
  CSS transition, so a change of mind mid-way simply reverses. Closing runs in
  reverse; when it lands, the real pill reappears and the card unmounts in the
  same frame.
*/
const CLOSE_MS = 400; // matches the closing transition in spotify.css

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type MorphRefs = {
  popup: RefObject<HTMLDivElement | null>;
  trigger: RefObject<HTMLButtonElement | null>;
  body: RefObject<HTMLDivElement | null>;
  actions: RefObject<Popover.Root.Actions | null>;
  open: RefObject<boolean>;
};

function sizes(el: HTMLElement, r: MorphRefs) {
  const trigger = r.trigger.current;
  const body = r.body.current;
  const pill = { w: trigger?.offsetWidth ?? 320, h: trigger?.offsetHeight ?? 44 };
  el.style.setProperty("--morph-pill-w", `${pill.w}px`);
  return { pill, card: { w: body?.offsetWidth ?? pill.w, h: body?.offsetHeight ?? pill.h } };
}

function setSize(el: HTMLElement, size: { w: number; h: number }) {
  el.style.width = `${size.w}px`;
  el.style.height = `${size.h}px`;
}

function morphOpen(el: HTMLElement, r: MorphRefs) {
  // Cover the pill on this frame; the card starts as an exact copy of it.
  if (r.trigger.current) r.trigger.current.style.opacity = "0";
  const { pill, card } = sizes(el, r);
  if (!el.dataset.morph) {
    // Fresh mount: place it at the pill's size without a transition, then let it grow.
    el.style.transition = "none";
    setSize(el, pill);
    void el.offsetWidth;
    el.style.transition = "";
  }
  el.dataset.morph = "open";
  setSize(el, card);
}

/** The popup's ref. Base UI merges refs and re-attaches on renders, so only a real element counts. */
function attachPopup(el: HTMLDivElement | null, r: MorphRefs) {
  if (!el) return;
  r.popup.current = el;
  if (r.open.current && el.dataset.morph !== "open") morphOpen(el, r);
}

function morphClose(el: HTMLElement, r: MorphRefs) {
  el.dataset.morph = "closing";
  const finish = () => {
    if (el.dataset.morph !== "closing" || r.open.current) return; // reopened mid-way
    if (r.trigger.current) r.trigger.current.style.opacity = "";
    delete el.dataset.morph;
    if (r.popup.current === el) r.popup.current = null;
    r.actions.current?.unmount();
  };
  if (prefersReducedMotion()) {
    // Next frame: Base UI has entered its closing phase by then and accepts the unmount.
    requestAnimationFrame(finish);
    return;
  }
  setSize(el, sizes(el, r).pill);
  // Finish when the shrink actually lands; the timer only covers a missed transitionend.
  const onEnd = (e: TransitionEvent) => {
    if (e.target !== el || e.propertyName !== "height") return;
    el.removeEventListener("transitionend", onEnd);
    finish();
  };
  el.addEventListener("transitionend", onEnd);
  window.setTimeout(() => {
    el.removeEventListener("transitionend", onEnd);
    finish();
  }, CLOSE_MS + 200);
}

/**
 * The pill is a Base UI Popover trigger; the card is the popover's popup.
 * Base UI owns hover (with delays), tap to toggle (a first tap only opens, it
 * never navigates), tap outside, Escape, focus return and the ARIA wiring;
 * this component owns the morph.
 */
function ListeningPill({ data, checkedAt }: { data: Listening; checkedAt: number }) {
  const { track } = data;
  const [open, setOpen] = useState(false);
  // PRD: keyboard focus alone expands the pill. Opened that way, focus stays on
  // the pill (Tab then moves into the card); opened by Enter/Space, Base UI
  // moves focus into the card as usual.
  const openedByFocus = useRef(false);
  // Closing from inside the card returns focus to the pill; that return must not reopen it.
  const returningFocus = useRef(false);
  const still = useStillMotion();
  const cover = useCoverColour(track.albumArt || undefined);

  const actionsRef = useRef<Popover.Root.Actions | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  // Mirrors `open` for the portal ref callback, which runs before effects would sync it.
  const openRef = useRef(false);
  const changeOpen = (next: boolean) => {
    openRef.current = next;
    setOpen(next);
  };

  const refs = useMemo<MorphRefs>(
    () => ({ popup: popupRef, trigger: triggerRef, body: bodyRef, actions: actionsRef, open: openRef }),
    [],
  );

  // Stable, so React attaches it once per mount (a new function each render would
  // detach and reattach it, re-running the morph). The popup mounts inside a
  // portal; start the morph the moment it is attached.
  const popupCallback = useCallback((el: HTMLDivElement | null) => attachPopup(el, refs), [refs]);

  useEffect(() => {
    const el = popupRef.current;
    if (!el) return;
    if (open && el.dataset.morph === "closing") morphOpen(el, refs);
    else if (!open && el.dataset.morph !== "closing") morphClose(el, refs);
  }, [open, refs]);

  const when = data.status === "recent" ? relativeTime(data.playedAt, checkedAt || Date.parse(data.playedAt)) : "";
  const label =
    data.status === "playing"
      ? `Now playing on Spotify: ${track.title} by ${track.artists}`
      : `Last played on Spotify${when ? `, ${when}` : ""}: ${track.title} by ${track.artists}`;

  return (
    <Popover.Root
      open={open}
      actionsRef={actionsRef}
      onOpenChange={(next, details) => {
        if (!next) {
          openedByFocus.current = false;
          returningFocus.current = !!document.activeElement?.closest(".spotify-card");
          // Keep the card mounted while it shrinks back into the pill; the morph
          // unmounts it (at once under reduced motion).
          details.preventUnmountOnClose();
        }
        changeOpen(next);
      }}
    >
      <div className="spotify-pill relative z-30 h-(--pill-h) w-(--pill-w)">
        <Popover.Trigger
          ref={triggerRef}
          openOnHover
          delay={HOVER_OPEN_MS}
          closeDelay={HOVER_CLOSE_MS}
          aria-label={label}
          onFocus={(e) => {
            if (returningFocus.current) {
              returningFocus.current = false;
              return;
            }
            if (open || !e.currentTarget.matches(":focus-visible")) return;
            openedByFocus.current = true;
            changeOpen(true);
          }}
          className="spotify-trigger spotify-glass relative flex h-(--pill-h) w-full cursor-pointer items-center gap-2.5 rounded-(--pill-r) pr-5 pl-3.5 text-left select-none focus-visible:rounded-(--pill-r)"
        >
          <Mark />
          <span className="min-w-0 flex-1">
            <Ticker still={still} paused={open}>
              <span className="text-[0.9375rem] leading-[1.4] text-ink">
                {track.title}
                <span className="px-1.5 text-ink-faint">·</span>
                <span className="text-ink-muted">{track.artists}</span>
              </span>
            </Ticker>
          </span>
        </Popover.Trigger>
      </div>

      <Popover.Portal>
        <Popover.Positioner
          side="bottom"
          align="center"
          sideOffset={({ anchor }) => -anchor.height}
          collisionAvoidance={{ side: "none", align: "shift" }}
          collisionPadding={16}
          className="spotify-pill z-40 w-(--pill-w-open)"
        >
          <Popover.Popup
            ref={popupCallback}
            initialFocus={() => !openedByFocus.current}
            className="spotify-card spotify-glass relative mx-auto overflow-hidden rounded-(--pill-r) outline-none"
            style={cover ? ({ "--pill-cover": cover } as CSSProperties) : undefined}
          >
            {/* The pill's own row, so the card's first frame matches the pill exactly. */}
            <div
              aria-hidden
              className="spotify-card-row pointer-events-none absolute top-0 left-1/2 flex h-(--pill-h) w-(--morph-pill-w,var(--pill-w)) -translate-x-1/2 items-center gap-2.5 pr-5 pl-3.5"
            >
              <Mark />
              <span className="min-w-0 flex-1 truncate text-[0.9375rem] leading-[1.4] text-ink">
                {track.title}
                <span className="px-1.5 text-ink-faint">·</span>
                <span className="text-ink-muted">{track.artists}</span>
              </span>
            </div>

            {/* Laid out at the card's final width from the first frame; the box grows to reveal it. */}
            <div ref={bodyRef} className="spotify-card-body absolute top-0 left-1/2 flex w-(--pill-w-open) -translate-x-1/2 flex-col">
              <a href={track.url} target="_blank" rel="noopener noreferrer"
                className="group/track relative isolate flex aspect-square flex-col justify-end overflow-hidden focus-visible:outline-offset-[-3px]">
                <Cover track={track} decorative />
                <div className="relative z-10 bg-linear-to-t from-black/95 via-black/80 to-transparent px-4 pt-12 pb-4 text-white [overflow-wrap:anywhere]">
                  <span className="text-xs text-white/85">
                    {data.status === "playing" ? "Now playing" : "Last played"} · Spotify
                  </span>
                  <Popover.Title className="mt-1 text-lg leading-tight text-white group-hover/track:underline">
                    {track.title}
                  </Popover.Title>
                  <Popover.Description className="mt-1 text-sm leading-tight text-white/90">
                    {track.artists}<span className="sr-only">. Open track on Spotify</span>
                  </Popover.Description>
                </div>
                <span aria-hidden className="absolute top-3 right-3 rounded-full bg-black/65 px-2 text-white">&nearr;</span>
              </a>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** Mike's listening, from the Spotify Web API. Never blocks the page: every failure renders calmly. */
export function SpotifyPill() {
  const { data, checkedAt } = useNowPlaying();
  if (data && (data.status === "playing" || data.status === "recent")) return <ListeningPill data={data} checkedAt={checkedAt} />;
  return <QuietPill data={data} />;
}
