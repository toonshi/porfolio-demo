import Image from "next/image";
import type { Testimonial } from "@/lib/content/types";
import { SocialRow } from "./SocialRow";
import { Story } from "./Story";

/** First letter of the first and last word: "Amani Otieno" -> "AO". */
function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1][0] ?? "") : "";
  return (first + last).toUpperCase();
}

/**
 * Square portrait, or a monogram tile on the same square and radius when no
 * photo was supplied, so every card in a row starts the same way.
 * The photo sits beside the name in the caption, so it is decorative (alt="").
 */
function Portrait({ name, photo }: { name: string; photo?: string }) {
  if (photo) {
    return (
      <div className="media-frame relative aspect-square w-full max-sm:size-14 max-sm:rounded-[16px]!">
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 56px"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className="@container flex aspect-square w-full items-center justify-center rounded-media bg-chip select-none max-sm:size-14 max-sm:rounded-[16px]"
    >
      <span className="font-serif text-[34cqi] leading-none tracking-[-0.02em] text-ink-muted italic">
        {initials(name)}
      </span>
    </div>
  );
}

export function FriendCard({ testimonial, headingId }: { testimonial: Testimonial; headingId: string }) {
  const { name, role, story, photo, links } = testimonial;
  return (
    <article
      tabIndex={-1}
      aria-labelledby={headingId}
      className="flex h-full flex-col rounded-card bg-raised p-2 max-sm:grid max-sm:grid-cols-[3.5rem_1fr] max-sm:items-center max-sm:gap-x-3.5 max-sm:p-4"
    >
      <Portrait name={name} photo={photo} />
      {/* Phones: small portrait beside the name, story full width below. */}
      <figure className="flex flex-col gap-4 px-4 pt-5 pb-5 max-sm:contents">
        <figcaption className="flex flex-col gap-1">
          <span
            id={headingId}
            className="font-serif text-[1.375rem] leading-[1.2] tracking-[-0.008em] text-balance text-ink italic"
          >
            {name}
          </span>
          <span className="t-small text-ink-faint">{role}</span>
        </figcaption>
        <Story text={story} />
      </figure>
      <div className="flex grow flex-col max-sm:col-span-2 max-sm:mt-3 max-sm:-mx-2 max-sm:-mb-2">
        <SocialRow name={name} links={links} />
      </div>
    </article>
  );
}
