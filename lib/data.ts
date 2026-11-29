export type ProjectLink = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type Project = {
  name: string;
  tag: string;
  description: string;
  links: ProjectLink[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    name: "Mshamba",
    tag: "Fintech · ICP · Motoko · Rust",
    description:
      "An agricultural equity tokenization platform that turns Kenyan farms into on-chain investable assets. Built the Motoko backend and Rust token factory on the Internet Computer, with escrow-oriented investment flows. Live on mainnet.",
    links: [
      { label: "GitHub", href: "https://github.com/toonshi/mshamba", variant: "primary" },
      { label: "Live on ICP", href: "https://pri4n-hyaaa-aaaac-a4beq-cai.icp0.io/", variant: "secondary" },
    ],
    featured: true,
  },
  {
    name: "Navous",
    tag: "Spatial Systems · Rust · Next.js · PostGIS",
    description:
      "An indoor navigation platform powered by a Rust positioning engine. Engineered a vector-native mapping layer and a 2.5D isometric interface to handle complex indoor spatial data where GPS fails.",
    links: [{ label: "Live Demo", href: "https://navous.app", variant: "primary" }],
    featured: true,
  },
  {
    name: "Tech for Nonprofits",
    tag: "Social Impact · Android · Django · Next.js",
    description:
      "A platform connecting tech volunteers with nonprofits, streamlining project management and volunteer coordination. I built the Django REST API, the Next.js dashboard, and an Android app, backed by Google Cloud Run, Cloud SQL, and Firebase.",
    links: [{ label: "Live Platform", href: "https://nonprofits.live", variant: "primary" }],
    featured: true,
  },
  {
    name: "Sokoline",
    tag: "E-commerce · Django · Next.js · M-Pesa · AI",
    description:
      "A production campus marketplace with verified transactions, Daraja (M-Pesa) and GavaConnect payment integrations, and AI-assisted discovery, helping students do business safely and legally.",
    links: [
      { label: "GitHub", href: "https://github.com/toonshi/sokoline", variant: "primary" },
      { label: "Live Demo", href: "https://sokoline.app", variant: "secondary" },
    ],
    featured: true,
  },
  {
    name: "Rebot",
    tag: "AI · Low-Code · RAG",
    description:
      "A low-code AI orchestration platform for building, deploying, and automating generative AI pipelines. Features a visual drag-and-drop builder, multi-agent workflows, and a RAG-powered knowledge base.",
    links: [{ label: "GitHub", href: "https://github.com/toonshi/rebot", variant: "primary" }],
    featured: true,
  },
  {
    name: "BrightSteps",
    tag: "Accessibility · Education · Web",
    description:
      "An accessibility-first suite built with the Ability-Allies team, including a core web app for digital inclusion and an educational extension, with adaptive and assistive interfaces for students with diverse needs.",
    links: [
      { label: "GitHub (App)", href: "https://github.com/Ability-allies/DSTV", variant: "primary" },
      { label: "GitHub (Edu)", href: "https://github.com/toonshi/brightsteps_edu", variant: "secondary" },
      { label: "Live Demo", href: "https://toonshi.github.io/brightSteps/", variant: "secondary" },
    ],
    featured: true,
  },
  {
    name: "Pharmiliar",
    tag: "AI · Python · Healthcare",
    description:
      "An AI-powered medical advisory system that helps users understand conditions, get localized recommendations, and estimate treatment costs through a price prediction model tuned to the local healthcare context.",
    links: [{ label: "GitHub", href: "https://github.com/toonshi/pharmiliar2.0", variant: "primary" }],
    featured: false,
  },
];

export type Experience = { org: string; role: string; description: string };

export const experience: Experience[] = [
  {
    org: "Mshamba",
    role: "Founder",
    description:
      "Leading the vision and technical architecture of a blockchain-based agricultural equity tokenization platform. Engineered the Motoko backend and Rust token factory on the Internet Computer (ICP), enabling decentralized capital raising for Kenyan farmers. Live on mainnet.",
  },
  {
    org: "Navous",
    role: "Founder",
    description:
      "Architecting an industry-ready spatial intelligence platform. Developed a high-performance positioning engine in Rust (WASM) and a vector-native mapping infrastructure using PostGIS and pgRouting.",
  },
  {
    org: "Tech for Nonprofits",
    role: "System Designer & Operations Associate",
    description:
      "Architecting scalable digital ecosystems for regional NGOs, focusing on API integrations and cross-platform mobile development in Kotlin.",
  },
];

export type Stat = { number: string; label: string };

export const stats: Stat[] = [
  { number: "10+", label: "Projects shipped" },
  { number: "5+", label: "Languages & stacks" },
  { number: "3+", label: "Years building" },
  { number: "Live", label: "On ICP mainnet" },
];

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  { title: "Languages", items: ["Rust", "Python", "Kotlin", "TypeScript", "SQL"] },
  { title: "Frameworks", items: ["Next.js", "Django", "Jetpack Compose", "Vercel AI SDK"] },
  { title: "Infrastructure", items: ["PostgreSQL", "Redis", "Internet Computer Protocol (ICP)", "Linux Systems"] },
  { title: "Specialized", items: ["System Architecture", "Fintech APIs (Daraja)", "Indoor Positioning"] },
];

export type Social = { label: string; href: string };

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/toonshi" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mikeagoya" },
  { label: "Medium", href: "https://medium.com/@agoyamike" },
  { label: "Email", href: "mailto:agoyamike@gmail.com" },
];
