import type { Project } from "@/lib/data";
import { btnPrimary, btnSecondary } from "@/components/ui";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-[0_16px_32px_rgba(34,34,59,0.08)]">
      <span className="mb-2 block font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.12em] text-accent">
        {project.tag}
      </span>
      <h3 className="mb-2 font-display text-xl font-bold">{project.name}</h3>
      <p className="mb-6 grow text-[0.95rem] leading-relaxed text-muted">{project.description}</p>
      <div className="flex flex-wrap gap-3">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener"
            className={link.variant === "primary" ? btnPrimary : btnSecondary}
          >
            {link.label} ↗
          </a>
        ))}
      </div>
    </article>
  );
}
