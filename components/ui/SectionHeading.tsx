import clsx from "clsx";
import type { ReactNode } from "react";

/** Centred section heading. `rule` adds the short hairline from the wireframe. */
export function SectionHeading({ id, children, rule = false, className = "" }: { id?: string; children: ReactNode; rule?: boolean; className?: string }) {
  return (
    <div className={clsx("flex flex-col items-center text-center", className)}>
      <h2 id={id} className="t-section font-display font-medium text-ink">
        {children}
      </h2>
      {rule ? <span aria-hidden className="mt-5 h-px w-24 bg-rule" /> : null}
    </div>
  );
}
