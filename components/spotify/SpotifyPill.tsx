"use client";

import "./spotify.css";
import { useRef, useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { Music2 } from "lucide-react";
import type { NowPlaying, Track } from "@/lib/content/types";
import { useNowPlaying, useStillMotion } from "./hooks";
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
  const cls = "block aspect-square w-full overflow-hidden rounded-[4px] lg:rounded-[8px]";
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
          sideOffset={8}
          collisionPadding={12}
          className="z-40 w-[min(11rem,calc(100vw-2rem))]"
        >
          <Popover.Popup aria-label={label} initialFocus={() => !openedByFocus.current}
            className="spotify-card rounded-[4px] bg-[#191414] shadow-xl outline-none lg:rounded-[8px]">
              <a href={track.url} target="_blank" rel="noopener noreferrer"
                aria-label={label + ". Listen on Spotify (opens in a new tab)"}
                className="block focus-visible:outline-offset-[-3px]">
                <Cover track={track} decorative />
              </a>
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
