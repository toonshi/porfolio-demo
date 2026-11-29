import type { Testimonial } from "@/lib/content/types";
import { FriendCard } from "./FriendCard";
import { FriendsGrid } from "./FriendsGrid";

/** How many approved cards show before Show more. */
const INITIAL_VISIBLE = 9;

export function FriendsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) {
    // COPY PENDING: empty state for when no notes are approved yet.
    return <p className="t-body text-center text-ink-muted">No notes yet.</p>;
  }
  return (
    <FriendsGrid initial={INITIAL_VISIBLE}>
      {testimonials.map((t) => (
        <FriendCard key={t.id} testimonial={t} headingId={`friend-${t.id}`} />
      ))}
    </FriendsGrid>
  );
}
