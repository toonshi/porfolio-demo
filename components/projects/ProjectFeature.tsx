import type { Project } from "@/lib/content/types";
import { ChipRow } from "@/components/ui/Chip";
import { Reel } from "@/components/reels/Reel";
import { ProjectLinks } from "./ProjectLinks";

/** Dream: the one featured project. Wide cinematic reel, then the story underneath. */
export function ProjectFeature({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;
  return (
    <article aria-labelledby={titleId} className="mx-auto w-full max-w-[1040px] rounded-card bg-raised p-2">
      <Reel id={project.slug} title={project.title} reel={project.reel} priority className="aspect-video" />
      <div className="mx-auto max-w-[72ch] px-4 py-5 sm:px-8 sm:py-6">
        <h3 id={titleId} className="t-title font-serif italic text-ink">{project.title}</h3>
        <div className="mt-3"><ChipRow items={project.tech} /></div>
        <p className="t-body mt-4 text-ink-muted">{project.description}</p>
        <ProjectLinks project={project} primary className="mt-5" />
      </div>
    </article>
  );
}
