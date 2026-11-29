"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Testimonial text. From sm up a long story is clamped to eight lines so cards
 * in a row stay even, with a "Read more" toggle that expands it in place (the
 * full text is always in the DOM). Phones always show the full story.
 */
export function Story({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      if (expanded) return;
      setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);

  return (
    <blockquote className="t-body text-ink [overflow-wrap:anywhere] max-sm:col-span-2 max-sm:mt-4">
      <p id={id} ref={ref} className={expanded ? "" : "sm:line-clamp-8"}>
        {text}
      </p>
      {overflows || expanded ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((v) => !v)}
          className="relative mt-2 text-[0.9375rem] text-ink-muted underline decoration-rule underline-offset-[0.22em] transition-[color,text-decoration-color] duration-(--dur-fast) ease-swift hover:text-ink hover:decoration-ink max-sm:hidden before:absolute before:-inset-x-2 before:-inset-y-3 before:content-['']"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      ) : null}
    </blockquote>
  );
}
