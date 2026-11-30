/** Content model. Every entry carries `placeholder` until Mike supplies the real thing. */

export type Reel = {
  /** Path under /public, muted autoplay loop. */
  src: string;
  /** Still shown before playback and when autoplay is blocked. */
  poster: string;
  /** Describes what the footage shows, for the play action and player. */
  alt: string;
};

export type Repo = { url: string; public: boolean };

export type Project = {
  slug: string;
  title: string;
  reel: Reel;
  tech: string[];
  description: string;
  /** Live site, when one exists. */
  live?: string;
  /** Only a public repo is ever linked. */
  repo?: Repo;
  placeholder: boolean;
};

export type AboutStory = {
  id: "career" | "ventures" | "dreams" | "hobbies";
  heading: string;
  body: string[];
  image: { src: string; alt: string; width: number; height: number; /** CSS object-position */ focus?: string; zoom?: number };
  placeholder: boolean;
};

export type SocialLinks = {
  instagram?: string;
  x?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
};

export type Testimonial = {
  id: string;
  story: string;
  name: string;
  role: string;
  photo?: string;
  links: SocialLinks;
  placeholder: boolean;
};

export type Track = {
  title: string;
  artists: string;
  albumArt: string;
  url: string;
};

export type NowPlaying =
  | { status: "playing"; track: Track; source: "spotify" | "mock" }
  | { status: "recent"; track: Track; playedAt: string; source: "spotify" | "mock" }
  | { status: "empty"; source: "spotify" | "mock" }
  | { status: "error"; source: "spotify" | "mock" };
