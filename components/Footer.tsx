import { socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4">
        <span className="font-mono font-bold tracking-wider text-accent">MA</span>
        <div className="flex flex-wrap gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener" : undefined}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          ))}
        </div>
        <span className="text-sm text-muted">© 2026 Michael Agoya</span>
      </div>
    </footer>
  );
}
