export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  locationOrType: string;
  description: string;
  highlights: string[];
  footerNote?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export const experienceData = {
  eyebrow: "EXPERIENCE & LEADERSHIP",
  heading: "Building Beyond Development.",
  featured: {
    id: "v2-labs-global",
    organization: "V2 Labs Global",
    role: "CEO & Founder",
    period: "Present",
    locationOrType: "Product Studio & Consulting",
    description:
      "Through V2 Labs Global — the studio I run — we partner with founders and growing businesses to design, engineer, and ship reliable web platforms, e-commerce stores, and AI workflows.",
    highlights: [
      "Direct founder-to-founder scoping, architecture, and delivery.",
      "End-to-end execution across Next.js, Django, and AI integrations.",
      "Clear milestone plans, weekly demos, and predictable shipping.",
      "Post-launch maintenance, performance tuning, and feature iteration.",
      "Hands-on technical leadership across our client builds.",
    ],
    ctaLabel: "Visit V2 Labs Global",
    ctaHref: "https://v2labsglobal.com",
  } satisfies ExperienceEntry,
  additional: [
    {
      id: "webproarts-internship",
      organization: "WebProarts",
      role: "Web Development Intern",
      period: "[ADD REAL DATES]",
      locationOrType: "Industry Internship",
      description:
        "Contributed to client web development workflows, responsive UI implementation, and production QA in a commercial agency setting.",
      highlights: [
        "Built responsive front-end layouts and reusable UI components.",
        "Tested, debugged, and refined live web deliverables prior to launch.",
        "[ADD REAL DELIVERABLE OR METRIC FROM THIS INTERNSHIP]",
      ],
      footerNote:
        "Commercial front-end foundation prior to founding V2 Labs Global.",
    },
  ] satisfies ExperienceEntry[],
};
