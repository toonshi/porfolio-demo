import type { Project } from "@/lib/content/types";
import { ChipRow } from "@/components/ui/Chip";
import { Reel } from "@/components/reels/Reel";
import { ProjectLinks } from "./ProjectLinks";

/** Grid card: the footage leads, text stays tight, links pin to the bottom. */
export function ProjectCard({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;
  return (
    <article aria-labelledby={titleId} className="flex h-full flex-col rounded-card bg-raised p-2">
      <Reel id={project.slug} title={project.title} reel={project.reel} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3 sm:px-4 sm:pb-4">
        <h3 id={titleId} className="t-title font-serif italic text-ink">
          {project.title}
        </h3>
        <div className="mt-3">
          <ChipRow items={project.tech} />
        </div>
        <p className="t-small mt-3 text-ink-muted">{project.description}</p>
        <div className="mt-auto pt-5">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
