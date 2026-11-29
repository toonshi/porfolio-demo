import clsx from "clsx";
import type { Project } from "@/lib/content/types";
import { ProjectCard } from "./ProjectCard";

/**
 * Three columns from lg, two from sm, one below. DOM order is reading order.
 * A short last row is centred instead of leaving an empty cell: at lg the grid
 * has six tracks, each card spans two, and the first card of a 2-card last row
 * starts at track 2; at sm an odd last card spans both columns.
 */
function placement(index: number, count: number) {
  const last = index === count - 1;
  return clsx(
    "sm:col-span-1 lg:col-span-2",
    count % 3 === 2 && index === count - 2 && "lg:col-start-2",
    count % 3 === 1 && last && "lg:col-start-3",
    count % 2 === 1 && last && "sm:max-lg:col-span-2 sm:max-lg:mx-auto sm:max-lg:w-[calc(50%-0.625rem)]",
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-6">
      {projects.map((project, i) => (
        <li key={project.slug} className={placement(i, projects.length)}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
