import clsx from "clsx";
import type { ReactNode } from "react";

const swap = "transition-[opacity,filter,scale] duration-300 ease-swift";
const shown = "scale-100 opacity-100 blur-0";
const hidden = "scale-[0.25] opacity-0 blur-[4px]";

/**
 * Two icons stacked and cross-faded, so a state change animates both ways
 * without unmounting either icon.
 */
export function IconSwap({ on, onIcon, offIcon, size = 20 }: { on: boolean; onIcon: ReactNode; offIcon: ReactNode; size?: number }) {
  return (
    <span aria-hidden className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <span className={clsx("absolute inset-0 flex items-center justify-center", swap, on ? shown : hidden)}>{onIcon}</span>
      <span className={clsx("flex items-center justify-center", swap, on ? hidden : shown)}>{offIcon}</span>
    </span>
  );
}
