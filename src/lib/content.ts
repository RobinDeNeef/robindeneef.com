/**
 * The vocabulary for article front matter. Posts are checked against these
 * lists at build time (see api.ts), so a typo fails the build.
 */
export const CONTENT_TYPES = {
  essay: "Essay",
  guide: "Guide",
  research: "Research",
  "field-note": "Field note",
  "build-log": "Build log",
  "case-study": "Case study",
  tool: "Tools & experiments",
} as const;

export type ContentType = keyof typeof CONTENT_TYPES;

export const TOPICS = [
  "Marketing intelligence",
  "AI",
  "Data engineering",
  "Software",
  "Entrepreneurship",
  "Hardware",
] as const;

export type Topic = (typeof TOPICS)[number];

export type Cta = { text: string; label: string; href: string };

/** Reusable article calls to action: `cta: adprophet` in front matter. */
export const CTAS = {
  adprophet: {
    text: "I’m building Ad Prophet to help marketing teams see which ads work, and what to do next.",
    label: "Explore Ad Prophet",
    href: "https://adprophet.io/",
  },
  discuss: {
    text: "Working on something similar in your marketing team? I’m happy to think along.",
    label: "Discuss a project with me",
    href: "/work-with-me/",
  },
  subscribe: {
    text: "I write letters about what I’m building and what I learn along the way.",
    label: "Get my next letter",
    href: "#letter-email",
  },
} satisfies Record<string, Cta>;
