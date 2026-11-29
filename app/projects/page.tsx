import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { eyebrow, sectionTitle } from "@/components/ui";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects - Michael Agoya",
};

export default function ProjectsPage() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1100px]">
        <span className={eyebrow}>Portfolio</span>
        <h2 className={sectionTitle}>All Projects</h2>
        <p className="max-w-[58ch] leading-relaxed text-muted">
          Systems I have architected and deployed across fintech, AI, indoor spatial intelligence,
          and social impact.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
