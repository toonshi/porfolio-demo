"use client";

import clsx from "clsx";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { useReels, type ReelEntry } from "./ReelProvider";
import { IconSwap } from "./IconSwap";
import { clearStill, formatTime, paintStill, prefersReducedMotion, seekTo, stillClass, waitForEvent } from "./motion";

const SEEK_STEP = 5;
// Matches --dur-mid / --dur-fast: the exit is shorter and softer than the enter.
const OPEN_MS = 200;
const CLOSE_MS = 150;

/*
  The seek bar. Pseudo-elements cannot be expressed as utilities, so they live here.
*/
const css = `
.reel-seek {
  --track: color-mix(in oklab, var(--ink) 26%, transparent);
  -webkit-appearance: none;
  appearance: none;
  height: 44px;
  background: transparent;
  cursor: pointer;
}
.reel-seek::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 9999px;
  background: linear-gradient(to right, var(--ink) var(--p, 0%), var(--track) var(--p, 0%));
}
.reel-seek::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border-radius: 9999px;
  background: var(--ink);
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.45);
  transition: scale 160ms cubic-bezier(0.2, 0, 0, 1);
}
.reel-seek:active::-webkit-slider-thumb { scale: 1.25; }
.reel-seek:focus-visible { outline: none; }
.reel-seek:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px var(--paper), 0 0 0 5px var(--ink); }
.reel-seek:focus-visible::-moz-range-thumb { box-shadow: 0 0 0 3px var(--paper), 0 0 0 5px var(--ink); }
.reel-seek::-moz-range-track { height: 4px; border-radius: 9999px; background: var(--track); }
.reel-seek::-moz-range-progress { height: 4px; border-radius: 9999px; background: var(--ink); }
.reel-seek::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 9999px; background: var(--ink); }
`;

function lockScroll() {
  const root = document.documentElement;
  // Keep a classic scrollbar's space so nothing reflows; overlay scrollbars need nothing.
  const hasGutter = window.innerWidth - root.clientWidth > 0;
  root.style.overflow = "hidden";
  if (hasGutter) root.style.scrollbarGutter = "stable";
}
function unlockScroll() {
  const s = document.documentElement.style;
  s.overflow = "";
  s.scrollbarGutter = "";
}

function ControlButton({ label, onClick, children, buttonRef }: { label: string; onClick: () => void; children: ReactNode; buttonRef?: React.Ref<HTMLButtonElement> }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill text-ink transition-[background-color,scale] duration-(--dur-fast) ease-swift hover:bg-chip-hover active:scale-[0.96]"
    >
      {children}
    </button>
  );
}

/** The one large player. Mounted once; opened by any reel through the provider. */
export function ReelPlayer() {
  const { registerPlayer, setPlayerOpen } = useReels();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const stillRef = useRef<HTMLCanvasElement>(null);
  const entryRef = useRef<ReelEntry | null>(null);
  const busyRef = useRef(false);
  const openRef = useRef(false);
  const scrollRef = useRef(0);

  const [entry, setEntry] = useState<ReelEntry | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Restore the page exactly as it was: scroll, preview playback, focus on the reel.
  const finishClose = useCallback((unlock = true) => {
    openRef.current = false;
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    if (dialog) delete dialog.dataset.fade;
    if (unlock) unlockScroll();
    if (Math.abs(window.scrollY - scrollRef.current) > 1) window.scrollTo({ top: scrollRef.current, behavior: "instant" });
    videoRef.current?.pause();
    flushSync(() => setPlayerOpen(false));
    entryRef.current?.getFrame()?.focus({ preventScroll: true });
  }, [setPlayerOpen]);

  const open = useCallback(
    async (next: ReelEntry) => {
      const dialog = dialogRef.current;
      const frame = frameRef.current;
      if (busyRef.current || openRef.current || !dialog || !frame) return;
      busyRef.current = true;
      try {
        // Freeze the preview so the morph starts and ends on the same frame.
        const sourceVideo = next.getVideo();
        sourceVideo?.pause();
        const start = sourceVideo?.currentTime ?? 0;
        entryRef.current = next;
        flushSync(() => {
          setEntry(next);
          setMuted(true);
          setTime(start);
          setDuration(sourceVideo?.duration || 0);
        });
        const video = videoRef.current!;
        video.muted = true;
        // Hold the preview's frame over the player while it loads and seeks, so
        // the morph can start at once and still land on the same frame.
        const held = sourceVideo && stillRef.current ? paintStill(sourceVideo, stillRef.current) : false;
        if (!held) await seekTo(video, start);
        void seekTo(video, start).then(() => {
          clearStill(stillRef.current);
          if (openRef.current && entryRef.current === next) video.play().catch(() => {});
        });
        scrollRef.current = window.scrollY;
        // Lock before any snapshot: a viewport resize mid-transition aborts it.
        lockScroll();

        const show = () => {
          openRef.current = true;
          flushSync(() => setPlayerOpen(true));
          dialog.showModal();
          playButtonRef.current?.focus({ preventScroll: true });
        };

        if (prefersReducedMotion()) {
          show();
        } else {
          // Scale-and-fade in: the dialog mounts at 96% and transparent, then settles.
          dialog.dataset.fade = "start";
          show();
          requestAnimationFrame(() => requestAnimationFrame(() => (dialog.dataset.fade = "in")));
          await new Promise((r) => setTimeout(r, OPEN_MS));
          delete dialog.dataset.fade;
        }
      } finally {
        busyRef.current = false;
      }
    },
    [setPlayerOpen],
  );

  const close = useCallback(async () => {
    const dialog = dialogRef.current;
    const frame = frameRef.current;
    const video = videoRef.current;
    if (busyRef.current || !openRef.current || !dialog || !frame || !video) return;
    busyRef.current = true;
    try {
      const current = entryRef.current;
      const sourceVideo = current?.getVideo();
      video.pause();
      clearStill(stillRef.current);
      // The preview picks up where the visitor left the player. Its canvas holds
      // the player's last frame until the preview has seeked there.
      if (sourceVideo) {
        const t = video.currentTime;
        const reelStill = current?.getStill();
        if (reelStill && paintStill(video, reelStill)) {
          waitForEvent(sourceVideo, "seeked", 1500).then(() => clearStill(reelStill));
          sourceVideo.currentTime = t;
        } else {
          await seekTo(sourceVideo, t);
        }
      }

      if (prefersReducedMotion()) {
        finishClose();
      } else {
        dialog.dataset.fade = "out";
        await new Promise((r) => setTimeout(r, CLOSE_MS));
        finishClose();
      }
    } finally {
      busyRef.current = false;
    }
  }, [finishClose]);

  useEffect(() => {
    registerPlayer({ open: (e) => void open(e) });
    return () => registerPlayer(null);
  }, [open, registerPlayer]);

  // Smooth seek bar while playing; timeupdate alone is about 4 Hz.
  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v) setTime(v.currentTime);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const seek = (t: number) => {
    const v = videoRef.current;
    if (!v) return;
    const max = Number.isFinite(v.duration) ? v.duration : 0;
    v.currentTime = Math.min(Math.max(t, 0), max);
    setTime(v.currentTime);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const onButton = e.target instanceof HTMLButtonElement;
    switch (e.key) {
      case "Escape":
        e.preventDefault();
        void close();
        break;
      case " ":
        // A focused button keeps its own Space behaviour (the play button toggles anyway).
        if (onButton) return;
        e.preventDefault();
        togglePlay();
        break;
      case "ArrowLeft":
      case "ArrowRight":
        e.preventDefault();
        seek((videoRef.current?.currentTime ?? 0) + (e.key === "ArrowRight" ? SEEK_STEP : -SEEK_STEP));
        break;
      case "m":
      case "M":
        e.preventDefault();
        toggleSound();
        break;
    }
  };

  const progress = duration > 0 ? (time / duration) * 100 : 0;
  const title = entry ? `${entry.title} reel` : "Reel";

  return (
    <div>
      <style href="reel-player" precedence="medium">
        {css}
      </style>
      <dialog
        ref={dialogRef}
        aria-labelledby="reel-player-title"
        onKeyDown={onKeyDown}
        onCancel={(e) => {
          e.preventDefault();
          void close();
        }}
        onClose={() => {
          // The browser can force-close a modal; still restore the page.
          if (openRef.current) finishClose();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) void close();
        }}
        className={
          "group/dialog m-0 size-full max-h-none max-w-none items-center justify-center overflow-hidden overscroll-contain border-0 bg-transparent p-0 text-ink open:flex " +
          "backdrop:bg-paper/90 transition-opacity duration-(--dur-mid) ease-out backdrop:transition-opacity backdrop:duration-(--dur-mid) backdrop:ease-out " +
          "data-[fade=start]:opacity-0 data-[fade=start]:backdrop:opacity-0 " +
          "data-[fade=out]:opacity-0 data-[fade=out]:backdrop:opacity-0 data-[fade=out]:duration-(--dur-fast) data-[fade=out]:backdrop:duration-(--dur-fast)"
        }
      >
        <h2 id="reel-player-title" className="sr-only">
          {title}
        </h2>
        <div
          className={clsx(
            "relative flex w-[min(92vw,calc(86dvh*16/9))] flex-col transition-[scale] duration-(--dur-mid) ease-out",
            "group-data-[fade=start]/dialog:scale-[0.96] group-data-[fade=out]/dialog:scale-[0.98] group-data-[fade=out]/dialog:duration-(--dur-fast)",
          )}
        >
          <div ref={frameRef} className="media-frame relative aspect-video w-full">
            <video
              ref={videoRef}
              src={entry?.reel.src}
              poster={entry?.reel.poster}
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              aria-label={entry?.reel.alt}
              onClick={togglePlay}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onDurationChange={(e) => setDuration(e.currentTarget.duration)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onSeeked={(e) => setTime(e.currentTarget.currentTime)}
              onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
              className="absolute inset-0 size-full cursor-pointer object-contain"
            />
            <canvas ref={stillRef} aria-hidden className={clsx(stillClass, "object-contain")} />
          </div>

          <div className="mt-3 sm:absolute sm:inset-x-3 sm:bottom-3 sm:mt-0">
            <div className="glass flex items-center gap-1 rounded-pill p-1 sm:gap-2">
              <ControlButton buttonRef={playButtonRef} label={playing ? "Pause" : "Play"} onClick={togglePlay}>
                <IconSwap
                  on={playing}
                  onIcon={<Pause strokeWidth={1.5} className="size-5" fill="currentColor" />}
                  offIcon={<Play strokeWidth={1.5} className="size-5 translate-x-px" fill="currentColor" />}
                />
              </ControlButton>
              <span className="t-small w-10 shrink-0 text-right tabular-nums text-ink">{formatTime(time)}</span>
              <input
                type="range"
                aria-label="Seek"
                aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
                min={0}
                max={duration || 0}
                step={0.01}
                value={Math.min(time, duration || 0)}
                onChange={(e) => seek(Number(e.currentTarget.value))}
                className="reel-seek min-w-0 flex-1"
                style={{ "--p": `${progress}%` } as CSSProperties}
              />
              <span className="t-small w-10 shrink-0 tabular-nums text-ink-muted">{formatTime(duration)}</span>
              <ControlButton label={muted ? "Turn sound on" : "Turn sound off"} onClick={toggleSound}>
                <IconSwap
                  on={muted}
                  onIcon={<VolumeX strokeWidth={1.5} className="size-5" />}
                  offIcon={<Volume2 strokeWidth={1.5} className="size-5" />}
                />
              </ControlButton>
              <ControlButton label="Close" onClick={() => void close()}>
                <X strokeWidth={1.5} className="size-5" />
              </ControlButton>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
