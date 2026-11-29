import type { AboutStory } from "@/lib/content/types";
import { emailCopy } from "@/lib/content/about";
import { AboutRow, type RowLayout } from "./AboutRow";
import { EmailButton } from "./EmailButton";

/*
  Alternating rows. The photo switches sides each row, and size and text
  placement shift a little so the column reads as composed rather than stamped:
  wide photos (6 of 12 columns) hold centred text, narrow ones (5 columns) let
  the text settle low or sit high against the photo.
*/
const layouts: RowLayout[] = [
  { side: "right", size: "wide", align: "center" },
  { side: "left", size: "narrow", align: "end" },
  { side: "right", size: "narrow", align: "start" },
  { side: "left", size: "wide", align: "center" },
];

export function AboutSection({ stories, email }: { stories: AboutStory[]; email: string }) {
  return (
    <div>
      <div className="flex flex-col gap-[clamp(4.5rem,9vw,8.5rem)]">
        {stories.map((story, i) => (
          <AboutRow key={story.id} story={story} layout={layouts[i % layouts.length]} />
        ))}
      </div>
      <div className="mt-[clamp(4.5rem,9vw,8rem)] flex flex-col items-center">
        <EmailButton email={email} copy={emailCopy} />
      </div>
    </div>
  );
}
