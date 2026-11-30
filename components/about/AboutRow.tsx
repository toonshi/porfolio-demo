import clsx from "clsx";
import Image from "next/image";
import type { AboutStory } from "@/lib/content/types";

export function AboutRow({ story, photoLeft }: { story: AboutStory; photoLeft: boolean }) {
  const headingId = `about-${story.id}`;
  return (
    <article aria-labelledby={headingId} className="flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-x-6 lg:gap-x-10">
      <div className={clsx("contents md:row-start-1 md:flex md:flex-col", photoLeft ? "md:col-start-2" : "md:col-start-1")}>
        <h3 id={headingId} className="order-1 mb-5 font-serif italic text-ink t-title md:order-none md:mb-5 md:text-[2rem] md:leading-[1.15]">
          {story.heading}
        </h3>
        <div className="order-3 mx-auto max-w-[60ch] space-y-4 text-ink-muted t-body md:order-none">
          {story.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <figure className={clsx("order-2 mb-6 md:order-none md:row-start-1 md:mb-0", photoLeft ? "md:col-start-1" : "md:col-start-2")}>
        <div className="media-frame relative aspect-[4/5] md:aspect-[6/5] w-full">
          <Image
            src={story.image.src}
            alt={story.image.alt}
            fill
            sizes="(min-width: 960px) 440px, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
            style={{ objectPosition: story.image.focus, transformOrigin: story.image.focus, scale: story.image.zoom }}
          />
        </div>
      </figure>
    </article>
  );
}
