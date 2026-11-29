const QUERY = "(prefers-reduced-motion: reduce)";

/** Read the OS reduced-motion preference at the moment of an action. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(QUERY).matches;
}

export function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** Wait for one media event, or give up after `ms` so a stalled network never blocks the UI. */
export function waitForEvent(el: HTMLMediaElement, event: string, ms: number) {
  return new Promise<void>((resolve) => {
    const done = () => {
      window.clearTimeout(timer);
      el.removeEventListener(event, done);
      resolve();
    };
    const timer = window.setTimeout(done, ms);
    el.addEventListener(event, done, { once: true });
  });
}

/** Seek a video and wait until that frame is ready to paint. */
export async function seekTo(video: HTMLVideoElement, time: number) {
  if (video.readyState < HTMLMediaElement.HAVE_METADATA) await waitForEvent(video, "loadedmetadata", 1500);
  const target = Number.isFinite(video.duration) ? Math.min(time, Math.max(0, video.duration - 0.05)) : time;
  if (Math.abs(video.currentTime - target) < 0.04 && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return;
  const seeked = waitForEvent(video, "seeked", 700);
  video.currentTime = target;
  await seeked;
}

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/**
 * Freeze a video's current frame onto a canvas laid over another video, so a
 * hand-off between two elements shows the same frame while the second one seeks.
 */
export function paintStill(video: HTMLVideoElement, canvas: HTMLCanvasElement) {
  if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !video.videoWidth) return false;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  try {
    ctx.drawImage(video, 0, 0);
  } catch {
    return false;
  }
  canvas.dataset.still = "on";
  return true;
}

export function clearStill(canvas: HTMLCanvasElement | null | undefined) {
  if (canvas) delete canvas.dataset.still;
}

/** Shown only while `data-still="on"`; appears instantly, fades out. */
export const stillClass =
  "pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-(--dur-fast) ease-swift data-[still=on]:opacity-100 data-[still=on]:transition-none";
