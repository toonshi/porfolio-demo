import type { ReactNode } from "react";

/** Matte translucent label. Static, never interactive. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-8 items-center rounded-thumb bg-chip px-3.5 text-[0.875rem] leading-none text-ink">
      {children}
    </span>
  );
}

export function ChipRow({ items, label = "Built with" }: { items: string[]; label?: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap justify-center gap-2">
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}
