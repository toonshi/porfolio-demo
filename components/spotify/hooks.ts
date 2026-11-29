"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { NowPlaying } from "@/lib/content/types";

const ENDPOINT = "/api/spotify/now-playing";
const POLL_MS = 30_000;

const STATES = new Set(["playing", "recent", "empty", "error"]);

function isNowPlaying(v: unknown): v is NowPlaying {
  if (!v || typeof v !== "object") return false;
  const o = v as { status?: unknown; track?: { title?: unknown; url?: unknown } };
  if (typeof o.status !== "string" || !STATES.has(o.status)) return false;
  if (o.status === "playing" || o.status === "recent") return typeof o.track?.title === "string" && typeof o.track?.url === "string";
  return true;
}

const good = (d: NowPlaying | null) => d !== null && d.status !== "error";

/**
 * Fetches on mount and polls every 30s while the tab is visible. A failed
 * refresh keeps the last good answer. `data` is null while the first request
 * is in flight.
 *
 * Development only: `/?spotify=playing|recent|empty|error|long|loading` on the
 * page forces a state (forwarded to the route as `?mock=`).
 */
export function useNowPlaying() {
  const [data, setData] = useState<NowPlaying | null>(null);
  const [checkedAt, setCheckedAt] = useState(0);

  useEffect(() => {
    const forced = process.env.NODE_ENV === "development" ? new URLSearchParams(window.location.search).get("spotify") : null;
    if (forced === "loading") return;
    const url = forced ? `${ENDPOINT}?mock=${encodeURIComponent(forced)}` : ENDPOINT;

    let alive = true;
    let timer: ReturnType<typeof setInterval> | undefined;
    let ctrl: AbortController | undefined;

    const keepOrFail = (prev: NowPlaying | null): NowPlaying => (prev && good(prev) ? prev : { status: "error", source: "spotify" });

    const load = async () => {
      ctrl?.abort();
      ctrl = new AbortController();
      try {
        const res = await fetch(url, { cache: "no-store", signal: ctrl.signal });
        const next: unknown = res.ok ? await res.json() : null;
        if (!alive) return;
        if (!isNowPlaying(next) || next.status === "error") {
          setData(keepOrFail);
          return;
        }
        setCheckedAt(Date.now());
        setData((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
      } catch (err) {
        if (!alive || (err instanceof DOMException && err.name === "AbortError")) return;
        setData(keepOrFail);
      }
    };

    const start = () => {
      clearInterval(timer);
      void load();
      timer = setInterval(load, POLL_MS);
    };
    const onVisibility = () => (document.hidden ? clearInterval(timer) : start());

    if (document.hidden) void load();
    else start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      alive = false;
      clearInterval(timer);
      ctrl?.abort();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return { data, checkedAt };
}

// ------------------------------------------------------------ motion

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => {
    mq.removeEventListener("change", onChange);
    mo.disconnect();
  };
}
const motionStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused";

/** True under prefers-reduced-motion or when the visitor paused motion (html[data-motion="paused"]). */
export function useStillMotion() {
  return useSyncExternalStore(subscribeMotion, motionStill, () => true);
}

// ------------------------------------------------------------ cover tint

const tintCache = new Map<string, string | null>();

function averageColour(img: HTMLImageElement): string | null {
  const size = 16;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, size, size);
  const px = ctx.getImageData(0, 0, size, size).data; // throws on a tainted canvas
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] < 128) continue;
    r += px[i];
    g += px[i + 1];
    b += px[i + 2];
    n++;
  }
  if (!n) return null;
  return `rgb(${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)})`;
}

/**
 * Average colour of the cover art, sampled through a canvas. Returns null
 * until sampled, or for good when the image cannot be read (no CORS, error):
 * the pill then keeps its neutral glass.
 */
export function useCoverColour(src: string | undefined) {
  const [sampled, setSampled] = useState<{ src: string; colour: string | null } | null>(null);

  useEffect(() => {
    if (!src || tintCache.has(src)) return;
    let alive = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    const done = (colour: string | null) => {
      tintCache.set(src, colour);
      if (alive) setSampled({ src, colour });
    };
    img.onload = () => {
      try {
        done(averageColour(img));
      } catch {
        done(null);
      }
    };
    img.onerror = () => done(null);
    img.src = src;
    return () => {
      alive = false;
    };
  }, [src]);

  if (!src) return null;
  if (sampled?.src === src) return sampled.colour;
  return tintCache.get(src) ?? null;
}
