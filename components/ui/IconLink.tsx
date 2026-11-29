import type { ReactNode } from "react";

/**
 * Icon-only link with a 44px hit area. `label` is required and becomes the
 * accessible name (e.g. "Ada Lovelace on LinkedIn").
 */
export function IconLink({ href, label, children, size = 20 }: { href: string; label: string; children: ReactNode; size?: number }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="relative inline-flex size-9 items-center justify-center rounded-pill text-ink-muted transition-[color,background-color] duration-(--dur-fast) ease-swift hover:bg-chip hover:text-ink before:absolute before:-inset-1 before:content-['']"
    >
      <span aria-hidden className="flex items-center justify-center" style={{ width: size, height: size }}>
        {children}
      </span>
    </a>
  );
}
