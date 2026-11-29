"use client";

import "./spotify.css";
import { useRef, useState, type CSSProperties } from "react";
import clsx from "clsx";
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

/**
 * The pill is a Base UI Popover trigger; the card is the popover's popup, just
 * under the pill. Base UI owns hover (with delays), tap to toggle (a first tap
 * only opens, it never navigates), tap outside, Escape, focus return and the
 * ARIA wiring. Motion is in spotify.css.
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

  const when = data.status === "recent" ? relativeTime(data.playedAt, checkedAt || Date.parse(data.playedAt)) : "";
  const label =
    data.status === "playing"
      ? `Now playing on Spotify: ${track.title} by ${track.artists}`
      : `Last played on Spotify${when ? `, ${when}` : ""}: ${track.title} by ${track.artists}`;

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          openedByFocus.current = false;
          returningFocus.current = !!document.activeElement?.closest(".spotify-card");
        }
        setOpen(next);
      }}
    >
      <div className="spotify-pill relative z-30 h-(--pill-h) w-(--pill-w)">
        <Popover.Trigger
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
            setOpen(true);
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
          sideOffset={8}
          collisionAvoidance={{ side: "none", align: "shift" }}
          collisionPadding={16}
          className="spotify-pill z-40"
        >
          <Popover.Popup
            initialFocus={() => !openedByFocus.current}
            className={clsx("spotify-card glass flex w-(--pill-w-open) flex-col rounded-(--pill-r) outline-none", cover && "spotify-card-tinted")}
            style={cover ? ({ "--pill-cover": cover } as CSSProperties) : undefined}
          >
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
