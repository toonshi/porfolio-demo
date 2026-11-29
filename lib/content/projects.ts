import type { Project } from "./types";

// PLACEHOLDER: reels are CC test clips, copy is lorem ipsum. Replace with Mike's material.
// Link set-ups deliberately cover the PRD's cases: live + public repo, live + private
// repo (no GitHub link), public repo only.

const reel = (slug: string, alt: string) => ({
  src: `/placeholder/reels/${slug}.mp4`,
  poster: `/placeholder/reels/${slug}.jpg`,
  alt,
});

export const dream: Project = {
  slug: "dream",
  title: "Dream",
  reel: reel("dream", "Placeholder footage: jellyfish drifting through dark water"),
  tech: ["Lorem", "Ipsum", "Dolor"],
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, vel scelerisque nisl consectetur. Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper, cras justo odio dapibus ac facilisis in, egestas eget quam. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo.",
  // No live link until Dream ships: links only appear when they exist.
  repo: { url: "https://github.com/toonshi", public: true },
  placeholder: true,
};

export const projects: Project[] = [
  {
    slug: "navous",
    title: "Navous",
    reel: reel("navous", "Placeholder footage: a figure crossing a snowy landscape"),
    tech: ["Rust", "Next.js", "PostGIS"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur, vivamus sagittis lacus vel augue laoreet rutrum.",
    live: "https://navous.app",
    repo: { url: "https://github.com/toonshi", public: false },
    placeholder: true,
  },
  {
    slug: "kesi-yangu",
    title: "Kesi Yangu",
    reel: reel("kesi-yangu", "Placeholder footage: an animated rabbit in a meadow"),
    tech: ["Lorem", "Ipsum", "Sit"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis consectetur purus sit amet fermentum, sed posuere consectetur est at lobortis.",
    repo: { url: "https://github.com/toonshi", public: true },
    placeholder: true,
  },
  {
    slug: "staines",
    title: "Staines",
    reel: reel("staines", "Placeholder footage: a flower opening in time lapse"),
    tech: ["Amet", "Elit", "Sed"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id dolor id nibh ultricies vehicula ut id elit, donec sed odio dui.",
    // Links pending from Mike; none shown until they exist.
    placeholder: true,
  },
  {
    slug: "mshamba",
    title: "Mshamba",
    reel: reel("mshamba", "Placeholder footage: an animated meadow scene"),
    tech: ["Motoko", "Rust", "ICP"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam porta sem malesuada magna mollis euismod, maecenas sed diam eget risus varius blandit.",
    live: "https://pri4n-hyaaa-aaaac-a4beq-cai.icp0.io/",
    repo: { url: "https://github.com/toonshi/mshamba", public: true },
    placeholder: true,
  },
  {
    slug: "lorecode",
    title: "LoreCode",
    reel: reel("lorecode", "Placeholder footage: a lone traveller in a cold landscape"),
    tech: ["Lorem", "Dolor", "Amet"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi leo risus, porta ac consectetur ac, vestibulum at eros, praesent commodo cursus magna.",
    repo: { url: "https://github.com/toonshi", public: true },
    placeholder: true,
  },
];
