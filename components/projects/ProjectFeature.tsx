import type { Project } from "@/lib/content/types";
import { ChipRow } from "@/components/ui/Chip";
import { Reel } from "@/components/reels/Reel";
import { ProjectLinks } from "./ProjectLinks";

/** Dream: the one featured project. Wide cinematic reel, then the story underneath. */
export function ProjectFeature({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;
  return (
    <article aria-labelledby={titleId} className="mx-auto w-full max-w-[960px] rounded-card bg-raised p-2">
      <Reel id={project.slug} title={project.title} reel={project.reel} priority className="aspect-video md:aspect-[2.4/1]" />
      <div className="px-4 pt-5 pb-6 sm:px-6 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-10 md:px-8 md:pt-6 md:pb-8">
        <div>
          <h3 id={titleId} className="t-display font-serif italic text-ink">
            {project.title}
          </h3>
          <div className="mt-4 md:mt-5">
            <ChipRow items={project.tech} />
          </div>
          {/* Links sit with the title from md up, so they stay above the fold. */}
          <ProjectLinks project={project} primary className="mt-6 max-md:hidden" />
        </div>
        <div className="mt-6 md:mt-2">
          <p className="t-body max-w-[65ch] text-ink-muted">{project.description}</p>
          <ProjectLinks project={project} primary className="mt-6 md:hidden" />
        </div>
      </div>
    </article>
  );
}
