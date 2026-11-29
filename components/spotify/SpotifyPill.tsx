"use client";

import "./spotify.css";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { Popover } from "@base-ui/react/popover";
import { ArrowUpRight, Music2 } from "lucide-react";
import type { NowPlaying, Track } from "@/lib/content/types";
import { useCoverColour, useNowPlaying, useStillMotion } from "./hooks";
import { Ticker } from "./Ticker";

// COPY PENDING: Mike has not decided the empty and error copy (PRD, Spotify).
const EMPTY_COPY = "Not listening right now";
// COPY PENDING
const ERROR_COPY = "Spotify is unavailable";

type Listening = Extract<NowPlaying, { status: "playing" | "recent" }>;

const HOVER_OPEN_MS = 60;
const HOVER_CLOSE_MS = 140;

const quietSurface = "glass flex h-full items-center gap-2.5 rounded-(--pill-r) pr-5 pl-3.5";

/*
  Spotify brand rules (developer.spotify.com/documentation/design):
  the green logo is only for pure black or white grounds, so on this smoky glass
  we use the official white logo files, unaltered (never recoloured or dimmed).
  The icon alone is for tight spaces (min 21px); with room, the full logo
  (icon + wordmark, min 70px wide). Clear space: half the icon height.
*/
function Mark() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/spotify-icon-white.svg" alt="" aria-hidden width={22} height={22} className="size-[22px] shrink-0" />
  );
}

function FullLogo() {
  return (
    // 823.46 x 225.25 artwork: 22px tall is about 80px wide.
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/spotify-full-logo-white.svg" alt="" aria-hidden width={80} height={22} className="h-[22px] w-auto shrink-0" />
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
function Cover({ track }: { track: Track }) {
  const [failed, setFailed] = useState<string | null>(null);
  const cls = "spotify-art aspect-square w-full shrink-0 overflow-hidden";
  if (!track.albumArt || failed === track.albumArt) {
    return (
      <span aria-hidden className={`${cls} flex items-center justify-center bg-chip text-ink-faint`}>
        <Music2 strokeWidth={1.5} className="size-12" />
      </span>
    );
  }
  return (
    // Plain <img>: cover art comes from i.scdn.co and needs no remotePatterns config.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={track.albumArt}
      alt={`Cover art for ${track.title} by ${track.artists}`}
      width={640}
      height={640}
      decoding="async"
      onError={() => setFailed(track.albumArt)}
      className={`${cls} object-contain`}
    />
  );
}

function Status({ data, checkedAt }: { data: Listening; checkedAt: number }) {
  if (data.status === "playing") {
    return (
      <span className="flex items-center gap-2 text-[0.875rem] leading-none text-ink">
        Now playing
        <span aria-hidden className="spotify-live relative size-1.5 rounded-pill bg-spotify text-spotify" />
      </span>
    );
  }
  const ago = relativeTime(data.playedAt, checkedAt || Date.parse(data.playedAt));
  return (
    <span className="truncate text-[0.875rem] leading-none text-ink-muted">
      Last played
      {ago ? (
        <>
          <span aria-hidden className="px-1.5 text-ink-faint">
            ·
          </span>
          <time dateTime={data.playedAt} className="text-ink-faint">
            {ago}
          </time>
        </>
      ) : null}
    </span>
  );
}

/*
  The morph. One glass surface: the card (Base UI's popup) sits exactly over the
  pill and starts clipped to the pill's own box, so on frame one it looks like
  the pill. A critically damped spring (no bounce) opens the clip to the full
  card while, inside that same surface, the pill's row fades out and the card's
  content fades in. Closing runs the reverse, then the real pill reappears and
  the card unmounts in the same frame, so the two never show at once.
  Interrupting (hover back in mid-close) reverses from wherever the clip is.
  Native Web Animations, no animation library.
*/
const OPEN_MS = 460;
const CLOSE_MS = 340;
const SHADOW_ROOM = 40; // the open clip reaches past the card so its shadow shows

/** x(t) = 1 - (1 + wt)e^(-wt): a critically damped spring, sampled for CSS linear(). */
const SPRING = (() => {
  const w = 9.2;
  const n = 48;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return i === n ? 1 : +(1 - (1 + w * t) * Math.exp(-w * t)).toFixed(4);
  });
  return `linear(${pts.join(", ")})`;
})();
const EASE_OUT = "cubic-bezier(0.33, 1, 0.68, 1)";

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type MorphRefs = {
  popup: RefObject<HTMLDivElement | null>;
  trigger: RefObject<HTMLButtonElement | null>;
  row: RefObject<HTMLDivElement | null>;
  body: RefObject<HTMLDivElement | null>;
  actions: RefObject<Popover.Root.Actions | null>;
  running: RefObject<Animation[]>;
  open: RefObject<boolean>;
};

function geometry(el: HTMLElement, r: MorphRefs) {
  const trigger = r.trigger.current;
  const pillW = trigger?.offsetWidth ?? el.offsetWidth;
  const pillH = trigger?.offsetHeight ?? 44;
  const radius = pillH / 2;
  const x = Math.max(0, (el.offsetWidth - pillW) / 2);
  const b = Math.max(0, el.offsetHeight - pillH);
  el.style.setProperty("--morph-pill-w", `${pillW}px`);
  return {
    closed: `inset(0px ${x}px ${b}px ${x}px round ${radius}px)`,
    opened: `inset(-${SHADOW_ROOM}px -${SHADOW_ROOM}px -${SHADOW_ROOM}px -${SHADOW_ROOM}px round ${radius}px)`,
  };
}

/** Freeze every running morph animation where it is, so the next one starts from there. */
function settle(r: MorphRefs) {
  for (const a of r.running.current) {
    try {
      a.commitStyles();
    } catch {}
    a.cancel();
  }
  r.running.current = [];
}

function morphOpen(el: HTMLElement, r: MorphRefs) {
  // Cover the pill on this frame; the card's first frame is an exact copy of it.
  if (r.trigger.current) r.trigger.current.style.opacity = "0";
  const g = geometry(el, r);
  const reopening = el.dataset.morph === "closing";
  el.dataset.morph = "opening";
  const tintFrom = reopening ? getComputedStyle(el).getPropertyValue("--tint-mix") || "0%" : "0%";
  const clipFrom = reopening ? getComputedStyle(el).clipPath : g.closed;
  settle(r);
  const row = r.row.current;
  const body = r.body.current;
  if (prefersReducedMotion()) {
    el.style.clipPath = g.opened;
    el.style.setProperty("--tint-mix", "42%");
    if (row) row.style.opacity = "0";
    if (body) Object.assign(body.style, { opacity: "1", translate: "0 0", filter: "none" });
    return;
  }
  const anims = [
    el.animate([{ clipPath: clipFrom }, { clipPath: g.opened }], { duration: OPEN_MS, easing: SPRING, fill: "forwards" }),
    el.animate([{ "--tint-mix": tintFrom }, { "--tint-mix": "42%" }], { duration: OPEN_MS, easing: EASE_OUT, fill: "forwards" }),
  ];
  if (row)
    anims.push(
      row.animate([{ opacity: getComputedStyle(row).opacity, filter: "blur(0px)" }, { opacity: 0, filter: "blur(4px)" }], {
        duration: 140,
        easing: EASE_OUT,
        fill: "forwards",
      }),
    );
  if (body)
    anims.push(
      body.animate(
        [
          { opacity: getComputedStyle(body).opacity, translate: "0 -6px", filter: "blur(4px)" },
          { opacity: 1, translate: "0 0", filter: "blur(0px)" },
        ],
        { duration: 280, delay: 30, easing: EASE_OUT, fill: "both" },
      ),
    );
  r.running.current = anims;
}

/**
 * The popup's ref: start the morph when it attaches. Base UI merges refs and
 * re-attaches on renders, so a null here is not "the card left"; the pill is
 * restored only when the close finishes.
 */
function attachPopup(el: HTMLDivElement | null, r: MorphRefs) {
  if (el) r.popup.current = el;
  if (el && r.open.current && el.dataset.morph !== "opening") morphOpen(el, r);
}

function morphClose(el: HTMLElement, r: MorphRefs) {
  const finish = () => {
    if (r.trigger.current) r.trigger.current.style.opacity = "";
    settle(r);
    delete el.dataset.morph;
    if (r.popup.current === el) r.popup.current = null;
    r.actions.current?.unmount();
  };
  if (prefersReducedMotion()) {
    // Next frame: Base UI has entered its closing phase by then and accepts the unmount.
    el.dataset.morph = "closing";
    requestAnimationFrame(() => {
      if (el.dataset.morph === "closing" && !r.open.current) finish();
    });
    return;
  }
  const g = geometry(el, r);
  const clipFrom = getComputedStyle(el).clipPath;
  const tintFrom = getComputedStyle(el).getPropertyValue("--tint-mix") || "42%";
  el.dataset.morph = "closing";
  settle(r);
  const row = r.row.current;
  const body = r.body.current;
  const clip = el.animate([{ clipPath: clipFrom }, { clipPath: g.closed }], { duration: CLOSE_MS, easing: SPRING, fill: "forwards" });
  const anims = [clip, el.animate([{ "--tint-mix": tintFrom }, { "--tint-mix": "0%" }], { duration: CLOSE_MS, easing: EASE_OUT, fill: "forwards" })];
  if (body)
    anims.push(
      body.animate([{ opacity: getComputedStyle(body).opacity, filter: "blur(0px)" }, { opacity: 0, filter: "blur(4px)" }], {
        duration: 120,
        easing: EASE_OUT,
        fill: "forwards",
      }),
    );
  if (row)
    anims.push(
      row.animate([{ opacity: getComputedStyle(row).opacity, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0px)" }], {
        duration: 180,
        delay: 70,
        easing: EASE_OUT,
        fill: "both",
      }),
    );
  r.running.current = anims;
  clip.finished.then(
    () => {
      if (el.dataset.morph === "closing" && !r.open.current) finish();
    },
    () => {},
  );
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
  const rowRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const running = useRef<Animation[]>([]);
  // Mirrors `open` for the portal ref callback, which runs before effects would sync it.
  const openRef = useRef(false);
  const changeOpen = (next: boolean) => {
    openRef.current = next;
    setOpen(next);
  };

  const refs = useMemo<MorphRefs>(
    () => ({ popup: popupRef, trigger: triggerRef, row: rowRef, body: bodyRef, actions: actionsRef, running, open: openRef }),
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
          className="spotify-trigger glass flex h-(--pill-h) w-full cursor-pointer items-center gap-2.5 rounded-(--pill-r) pr-5 pl-3.5 text-left select-none focus-visible:rounded-(--pill-r)"
        >
          <Mark />
          <span className="min-w-0 flex-1">
            <Ticker still={still} paused={open}>
              <span className="text-[0.9375rem] leading-[1.4] text-ink">
                {track.title}
                <span className="px-1.5 text-ink-faint">·</span>
                {track.artists}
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
          className="spotify-pill z-40"
        >
          <Popover.Popup
            ref={popupCallback}
            initialFocus={() => !openedByFocus.current}
            className="spotify-card glass relative flex w-(--pill-w-open) flex-col rounded-(--pill-r) outline-none"
            style={cover ? ({ "--pill-cover": cover } as CSSProperties) : undefined}
          >
            {/* The pill's own row, so the card's first frame matches the pill exactly. */}
            <div
              ref={rowRef}
              aria-hidden
              className="pointer-events-none absolute top-0 left-1/2 flex h-(--pill-h) w-(--morph-pill-w,var(--pill-w)) -translate-x-1/2 items-center gap-2.5 pr-5 pl-3.5"
            >
              <Mark />
              <span className="min-w-0 flex-1 truncate text-[0.9375rem] leading-[1.4] text-ink">
                {track.title}
                <span className="px-1.5 text-ink-faint">·</span>
                {track.artists}
              </span>
            </div>

            <div ref={bodyRef} className="spotify-card-body flex flex-col">
              <div aria-hidden className="flex h-(--pill-h) shrink-0 items-center justify-between gap-4 pr-(--pill-pad) pl-3.5">
                <FullLogo />
                <Status data={data} checkedAt={checkedAt} />
              </div>
              <div className="flex flex-col px-(--pill-pad) pb-(--pill-pad)">
                <Cover track={track} />
                {/* Full title and artist, never truncated here (Spotify: the entire metadata must be viewable). */}
                <div className="px-1.5 pt-4">
                  <Popover.Title className="text-[1.375rem] leading-[1.2] tracking-[-0.008em] text-balance text-ink italic [overflow-wrap:anywhere]">
                    {track.title}
                  </Popover.Title>
                  <Popover.Description className="mt-1 text-[0.9375rem] leading-[1.4] text-pretty text-ink-muted">
                    {track.artists}
                    <span className="sr-only">
                      {data.status === "playing" ? ", now playing on Spotify" : `, last played on Spotify${when ? ` ${when}` : ""}`}
                    </span>
                  </Popover.Description>
                </div>
                <a
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-4 inline-flex h-11 items-center justify-center gap-1.5 rounded-pill bg-chip px-5 text-[0.9375rem] leading-none text-ink transition-[background-color,scale] duration-(--dur-fast) ease-swift select-none hover:bg-chip-hover focus-visible:rounded-pill active:scale-[0.96]"
                >
                  Listen on Spotify
                  <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-[18px]" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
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
