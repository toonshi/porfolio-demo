import type { AboutStory } from "./types";

// PLACEHOLDER copy. Outline from PRD.md; Mike supplies final wording.
// Photo placements are the PRD's suggestions. Photographer credits unconfirmed.

export const about: AboutStory[] = [
  {
    id: "career",
    heading: "Career",
    body: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tech For Nonprofits and Natively AI. Writing at Techrift, Blockwisely and DITA.",
      "Leadership and teaching with ICPHub Kenya and GDG Cooperative University. Donec ullamcorper nulla non metus auctor fringilla.",
    ],
    image: { src: "/about/suited-portrait.png", alt: "Mike outdoors in a suit and tie, facing the camera", width: 546, height: 970, focus: "50% 35%", zoom: 1.25 },
    placeholder: true,
  },
  {
    id: "ventures",
    heading: "Ventures",
    body: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere consectetur est at lobortis, cras mattis consectetur purus sit amet fermentum.",
    ],
    image: { src: "/about/window-portrait.png", alt: "Mike in profile, looking out of a window", width: 438, height: 970, focus: "50% 16%" },
    placeholder: true,
  },
  {
    id: "dreams",
    heading: "Dreams & passions",
    body: [
      "Mentorship, telling the best stories, and making solutions for my community. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
    ],
    // Keep the open book in the crop.
    image: { src: "/about/reading.png", alt: "Mike in profile, reading an open book", width: 438, height: 970, focus: "50% 56%" },
    placeholder: true,
  },
  {
    id: "hobbies",
    heading: "Hobbies",
    body: [
      "Running and hiking, restaurants, and conversations. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    ],
    image: { src: "/about/outdoors.png", alt: "Mike sitting in the grass outdoors", width: 777, height: 930, focus: "50% 50%" },
    placeholder: true,
  },
];

// Interface copy for the Email me block at the end of About.
export const emailCopy = {
  button: "Email me",
  /** Read after the button name, so the action is clear before activation. */
  hint: "Copies my email address to your clipboard.",
  copied: "Email copied",
  failed: "Copying didn't work. My address is selected below so you can copy it.",
  manualLabel: "Copy my address from here:",
  mailto: "Or open it in your mail app",
};
