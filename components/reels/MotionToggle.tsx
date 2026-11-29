"use client";

import { Pause, Play } from "lucide-react";
import { useReels } from "./ReelProvider";
import { IconSwap } from "./IconSwap";

/**
 * Pause for everything that moves on its own (WCAG 2.2.2): reels, ticker.
 * A toggle button with a constant name; aria-pressed carries the state.
 */
export function MotionToggle() {
  const { motionPaused, setMotionPaused } = useReels();
  return (
    // The wrapper takes the page's `body > *` stacking rule so the button can be fixed.
    <div>
      <button
        type="button"
        aria-label="Pause motion"
        aria-pressed={motionPaused}
        onClick={() => setMotionPaused(!motionPaused)}
        className="glass fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-11 cursor-pointer items-center justify-center rounded-pill text-ink transition-[scale] duration-(--dur-fast) ease-swift active:scale-[0.96]"
      >
        <IconSwap
          on={motionPaused}
          size={18}
          onIcon={<Play strokeWidth={1.5} className="size-[18px] translate-x-px" fill="currentColor" />}
          offIcon={<Pause strokeWidth={1.5} className="size-[18px]" fill="currentColor" />}
        />
      </button>
    </div>
  );
}
