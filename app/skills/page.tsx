import type { Metadata } from "next";
import { btnPrimary, eyebrow, sectionTitle } from "@/components/ui";
import { skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "Skills - Michael Agoya",
};

export default function SkillsPage() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 text-center">
          <a href="/Resume.pdf" download className={btnPrimary}>
            Download Resume ↓
          </a>
        </div>

        <span className={eyebrow}>Toolkit</span>
        <h2 className={sectionTitle}>Technical Skills</h2>
        <p className="max-w-[58ch] leading-relaxed text-muted">
          A snapshot of the core technologies I use to architect and ship systems.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.title} className="rounded-xl border border-border bg-surface p-7">
              <h3 className="mb-4 font-mono text-sm uppercase tracking-[0.12em] text-accent">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-5 text-[0.95rem] text-muted before:absolute before:left-0 before:font-bold before:text-accent before:content-['›']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
