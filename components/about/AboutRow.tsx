import clsx from "clsx";
import Image from "next/image";
import type { AboutStory } from "@/lib/content/types";

export type RowLayout = {
  /** Which side the photo sits on at desktop widths. */
  side: "left" | "right";
  /** Wide spans six of twelve columns, narrow spans five. */
  size: "wide" | "narrow";
  /** Vertical placement of the text against the photo. */
  align: "center" | "end" | "start";
};

const imageCols = {
  right: { wide: "md:col-start-7 md:col-span-6", narrow: "md:col-start-8 md:col-span-5" },
  left: { wide: "md:col-start-1 md:col-span-6", narrow: "md:col-start-1 md:col-span-5" },
} as const;

const textCols = { right: "md:col-start-1 md:col-span-5", left: "md:col-start-8 md:col-span-5" } as const;

const textAlign = {
  center: "md:self-center",
  end: "md:self-end md:pb-14",
  start: "md:self-start md:pt-16",
} as const;

const sizes = {
  wide: "(min-width: 1180px) 540px, (min-width: 768px) 50vw, 100vw",
  narrow: "(min-width: 1180px) 440px, (min-width: 768px) 42vw, 100vw",
} as const;

/**
 * One story with its portrait. On mobile the heading, photo and text stack in
 * that order (the text wrapper is `display: contents` there, so its children
 * join the article's flex column); from md up the article becomes a 12 column
 * grid with the photo on `layout.side`.
 */
export function AboutRow({ story, layout, priority = false }: { story: AboutStory; layout: RowLayout; priority?: boolean }) {
  const headingId = `about-${story.id}`;
  return (
    <article aria-labelledby={headingId} className="flex flex-col md:grid md:grid-cols-12 md:gap-x-6 lg:gap-x-10">
      <div className={clsx("contents md:row-start-1 md:flex md:flex-col", textCols[layout.side], textAlign[layout.align])}>
        <h3 id={headingId} className="order-1 mb-5 font-serif italic text-ink t-title md:order-none md:mb-5 md:text-[2rem] md:leading-[1.15]">
          {story.heading}
        </h3>
        <div className="order-3 max-w-[60ch] space-y-4 text-ink-muted t-body md:order-none">
          {story.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <figure className={clsx("order-2 mb-6 md:order-none md:row-start-1 md:mb-0", imageCols[layout.side][layout.size])}>
        <div className="media-frame relative aspect-[4/5] w-full">
          <Image
            src={story.image.src}
            alt={story.image.alt}
            fill
            sizes={sizes[layout.size]}
            priority={priority}
            className="object-cover"
            style={{ objectPosition: story.image.focus ?? "50% 50%" }}
          />
        </div>
      </figure>
    </article>
  );
}
