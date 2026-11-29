"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Calm reading pace, in px per second. */
const SPEED = 30;
/** Space between the end of one copy and the start of the next, in px. */
const GAP = 40;

/**
 * One line of text that scrolls right to left, as a seamless loop, only when it
 * overflows. `still` (reduced motion, motion paused) keeps it stationary with
 * an ellipsis. `paused` freezes it in place while it is hidden.
 */
export function Ticker({ children, still, paused }: { children: ReactNode; still: boolean; paused?: boolean }) {
  const box = useRef<HTMLSpanElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<{ text: number; box: number } | null>(null);

  useEffect(() => {
    const b = box.current;
    const p = probe.current;
    if (!b || !p) return;
    const measure = () => setWidth({ text: p.offsetWidth, box: b.clientWidth });
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(p); // also catches the web font swapping in
    return () => ro.disconnect();
  }, []);

  const overflows = width !== null && width.text > width.box + 1;
  const moving = overflows && !still;
  const style = width ? ({ "--ticker-dur": `${((width.text + GAP) / SPEED).toFixed(2)}s` } as CSSProperties) : undefined;

  return (
    <span
      ref={box}
      aria-hidden
      className="spotify-ticker relative block min-w-0 overflow-hidden"
      data-moving={moving || undefined}
      data-paused={paused || undefined}
    >
      {/* Invisible measuring copy: the natural width of one line. */}
      <span ref={probe} className="invisible absolute top-0 left-0 whitespace-nowrap">
        {children}
      </span>
      {moving ? (
        <span className="spotify-ticker-track" style={style}>
          <span style={{ paddingRight: GAP }}>{children}</span>
          <span style={{ paddingRight: GAP }}>{children}</span>
        </span>
      ) : (
        <span className="block truncate">{children}</span>
      )}
    </span>
  );
}
