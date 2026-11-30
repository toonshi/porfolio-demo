import type { ReactNode } from "react";
import { Globe } from "lucide-react";
import { IconLink } from "@/components/ui/IconLink";
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/icons/brands";
import type { SocialLinks } from "@/lib/content/types";

type Entry = { key: keyof SocialLinks; label: (name: string) => string; icon: ReactNode; size: number };

// Fixed display order: Instagram, X, LinkedIn, GitHub, portfolio.
const ENTRIES: Entry[] = [
  { key: "instagram", label: (n) => `${n} on Instagram`, icon: <InstagramIcon />, size: 18 },
  { key: "x", label: (n) => `${n} on X`, icon: <XIcon />, size: 16 },
  { key: "linkedin", label: (n) => `${n} on LinkedIn`, icon: <LinkedInIcon />, size: 18 },
  { key: "github", label: (n) => `${n} on GitHub`, icon: <GitHubIcon />, size: 18 },
  { key: "portfolio", label: (n) => `${n}’s portfolio`, icon: <Globe strokeWidth={1.5} className="size-full" />, size: 20 },
];

/** Only the links the contributor supplied. Pinned to the card bottom so rows align. */
export function SocialRow({ name, links }: { name: string; links: SocialLinks }) {
  const present = ENTRIES.filter((e) => Boolean(links[e.key]));
  if (present.length === 0) return null;
  return (
    // px-2 + the 8px inner inset of each 36px IconLink lines the glyphs up with the text above.
    <ul aria-label={`${name}’s links`} className="mt-auto flex flex-wrap justify-center gap-2 px-2 pb-2">
      {present.map((e) => (
        <li key={e.key}>
          <IconLink href={links[e.key] as string} label={e.label(name)} size={e.size}>
            {e.icon}
          </IconLink>
        </li>
      ))}
    </ul>
  );
}
