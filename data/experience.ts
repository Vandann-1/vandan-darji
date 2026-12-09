export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  isEditablePlaceholder?: boolean;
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
    role: "CEO & Co-Founder",
    period: "Present",
    locationOrType: "Leadership & Technology Solutions",
    description:
      "Leading a technology-driven digital solutions company focused on helping businesses establish, improve and scale their digital presence.",
    highlights: [
      "Business strategy and development.",
      "Client relationships and partnerships.",
      "Product planning and execution.",
      "Digital solutions and service delivery.",
      "Team coordination and business growth.",
    ],
    ctaLabel: "Explore V2 Labs Global",
    ctaHref: "https://v2labsglobal.com",
  } satisfies ExperienceEntry,
  additional: [
    {
      id: "webproarts-internship",
      organization: "WebProarts",
      role: "Web Development Intern",
      period: "Editable Duration — Update in data/experience.ts",
      isEditablePlaceholder: true,
      locationOrType: "Internship Experience",
      description:
        "Hands-on industry internship contributing to web development workflows, responsive layouts, and practical production code.",
      highlights: [
        "Editable responsibility: Collaborated on front-end implementation and responsive UI components.",
        "Editable responsibility: Assisted in testing, debugging, and refining web deliverables.",
        "Update dates, role title, and specific deliverables in data/experience.ts.",
      ],
    },
  ] satisfies ExperienceEntry[],
};
