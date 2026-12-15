import { todo, type PortfolioMedia, type Text } from "./types";

export type BeyondItem = {
  kind: string;
  title: string;
  /** Your role, e.g. "Co-founder" or "President". Not shown until confirmed. */
  role: Text;
  detail?: Text;
  /** Optional link, e.g. a published project page or an external site. */
  href?: string;
  /** Photos revealed when the entry is opened. Shown in array order; the first leads. */
  media?: PortfolioMedia[];
  /** Short label for the photo set, e.g. "Supernova 2025". */
  mediaLabel?: string;
};

const helix = (id: string, alt: string): PortfolioMedia => ({
  id,
  src: `/images/beyond/helix-band/${id}.webp`,
  type: "image",
  alt,
  category: "event",
  aspect: "3/2",
  approved: true,
});

/** Beyond Code, in display order. */
export const beyond: BeyondItem[] = [
  {
    kind: "Entrepreneurship",
    title: "Scantry",
    role: "Co-founder",
    detail: "QR and facial-verification event access, from a polytechnic project used at WorldSkills ASEAN Singapore 2023 to a pre-seed-funded startup concept.",
    href: "/projects/scantry",
  },
  {
    kind: "Leadership",
    title: "NUS Helix Band",
    role: "Vice President",
    detail: "Performed at Supernova 2025, NUS's largest talent show, in front of an audience of more than 40,000.",
    mediaLabel: "Supernova 2025",
    media: [
      helix("supernova-drums", "Drummer playing under pink stage lights at Supernova 2025"),
      helix("supernova-full-band", "Helix Band performing at Supernova 2025 under green stage lights, with a large crowd in the foreground"),
      helix("supernova-crowd-lights", "The band on stage at Supernova 2025 as the crowd raises light sticks"),
      helix("supernova-blue-stage", "Keyboard and drums on a blue-lit Supernova 2025 stage"),
      helix("supernova-curtain-call", "Performers gathered on stage for the curtain call at Supernova 2025"),
    ],
  },
  {
    kind: "Leadership",
    title: "Temasek Polytechnic Engineering Peer Mentors Club",
    role: "President",
    detail: todo("One line on what you led"),
  },
];
