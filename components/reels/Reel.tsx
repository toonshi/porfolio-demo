"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Maximize2, Play } from "lucide-react";
import type { Reel as ReelMedia } from "@/lib/content/types";
import { useReels } from "./ReelProvider";
import { stillClass } from "./motion";

type Status = "idle" | "playing" | "paused" | "blocked";

type Props = {
  id: string;
  title: string;
  reel: ReelMedia;
  /** Aspect-ratio utilities for the frame, so the box is sized before any media loads. */
  className?: string;
  /** Preload the poster with high priority (the first-viewport reel). */
  priority?: boolean;
};

/**
 * A muted looping preview. Plays while on screen, pauses when off screen,
 * when the visitor pauses motion, or while the large player is open.
 * The whole frame is one button that opens the player.
 */
export function Reel({ id, title, reel, className = "", priority = false }: Props) {
  const { motionPaused, playerOpen, register, openReel } = useReels();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stillRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  if (priority) preload(reel.poster, { as: "image", fetchPriority: "high" });

  useEffect(
    () => register({ id, title, reel, getVideo: () => videoRef.current, getFrame: () => buttonRef.current, getStill: () => stillRef.current }),
    [id, title, reel, register],
  );

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = visible && !motionPaused && !playerOpen;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!shouldPlay) {
      video.pause();
      return;
    }
    let cancelled = false;
    video.muted = true;
    video.play().catch((err: unknown) => {
      // AbortError means a pause interrupted the request; only a refusal is "blocked".
      if (!cancelled && err instanceof DOMException && err.name === "NotAllowedError") setStatus("blocked");
    });
    return () => {
      cancelled = true;
    };
  }, [shouldPlay]);

  const showPlay = status !== "playing" && (motionPaused || status === "blocked");

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={`Open ${title} reel`}
      onClick={() => openReel(id)}
      className={clsx("media-frame group/reel relative block w-full cursor-pointer focus-visible:rounded-media!", className)}
    >
      <video
        ref={videoRef}
        src={reel.src}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden
        tabIndex={-1}
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus((s) => (s === "blocked" ? s : "paused"))}
        className="absolute inset-0 size-full object-cover transition-[scale] duration-(--dur-slow) ease-out group-hover/reel:scale-[1.015]"
      />
      <canvas ref={stillRef} aria-hidden className={clsx(stillClass, "object-cover")} />

      {/* Play action when autoplay is refused or motion is paused. */}
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-(--dur-mid) ease-swift",
          showPlay ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="flex size-16 items-center justify-center rounded-pill bg-paper/75 text-ink shadow-[0_8px_24px_-6px_rgb(0_0_0/0.5)] transition-[scale] duration-(--dur-fast) ease-swift group-hover/reel:scale-105">
          <Play strokeWidth={1.5} className="size-6 translate-x-0.5" fill="currentColor" />
        </span>
      </span>

      {/* Expand hint while the preview plays. */}
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-pill bg-paper/70 text-ink opacity-0 transition-opacity duration-(--dur-fast) ease-swift",
          !showPlay && "group-hover/reel:opacity-100 group-focus-visible/reel:opacity-100",
        )}
      >
        <Maximize2 strokeWidth={1.5} className="size-4" />
      </span>
    </button>
  );
}
