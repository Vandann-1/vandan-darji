export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  locationOrType: string;
  description: string;
  highlights: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export const experienceData = {
  eyebrow: "EXPERIENCE & LEADERSHIP",
  heading: "Building Beyond Development.",
  featured: {
    id: "v2-labs-global",
    organization: "V2 Labs Global",
    role: "Founder & Lead Engineer",
    period: "Present",
    locationOrType: "Product Studio & Consulting",
    description:
      "V2 Labs Global is the studio I run for larger projects — partnering with founders and businesses to design, engineer, and ship reliable web platforms, e-commerce stores, and AI workflows.",
    highlights: [
      "Direct founder-to-founder scoping, architecture, and delivery.",
      "End-to-end execution across Next.js, Django, and AI integrations.",
      "Written scope, milestone plans, and weekly staging demos.",
      "Post-launch maintenance, performance tuning, and feature sprints.",
      "Hands-on technical leadership across studio builds.",
    ],
    ctaLabel: "Visit V2 Labs Global",
    ctaHref: "https://v2labsglobal.com",
  } satisfies ExperienceEntry,
};
