import type { AboutStory } from "@/lib/content/types";
import { emailCopy } from "@/lib/content/about";
import { AboutRow } from "./AboutRow";
import { EmailButton } from "./EmailButton";

export function AboutSection({ stories, email }: { stories: AboutStory[]; email: string }) {
  return (
    <div>
      <div className="mx-auto flex max-w-[920px] flex-col gap-12 md:gap-16">
        {stories.map((story, i) => (
          <AboutRow key={story.id} story={story} photoLeft={i % 2 === 1} />
        ))}
      </div>
      <div className="mt-[clamp(4.5rem,9vw,8rem)] flex flex-col items-center">
        <EmailButton email={email} copy={emailCopy} />
      </div>
    </div>
  );
}
