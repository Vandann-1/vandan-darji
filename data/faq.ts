import { siteConfig } from "./site";

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const faqData = {
  headingPrefix: "Got",
  headingHighlight: "questions?",
  subtitle:
    "Straight answers on scope, pricing, timelines, and working across timezones.",
  ctaLabel: "Book a free 20-min call",
  leftColumn: [
    {
      number: "01/",
      question: "What services do you offer?",
      answer:
        "I build business websites, custom e-commerce storefronts, SaaS platforms, CRM/ERP workflow automation, Flutter mobile apps, AI-powered applications, and Google Business Profile & SEO systems using Next.js and Django.",
    },
    {
      number: "02/",
      question: "What does the engagement process look like?",
      answer: `We start with a free 20-minute call and a written scope, lock in clear milestones, ship weekly builds with demos, and launch smoothly. I work with ${siteConfig.availability.timezoneOverlap} overlap and reply within one business day.`,
    },
    {
      number: "03/",
      question: "What tech stack do you use?",
      answer:
        "Next.js, React, TypeScript, and Tailwind CSS on the frontend; Python, Django, Django REST Framework, PostgreSQL, MySQL, and MongoDB on the backend; Flutter for mobile; and LangChain with LLM APIs for AI integrations.",
    },
    {
      number: "04/",
      question: "How long does a project take?",
      answer:
        "Landing pages: 1–2 weeks. Full websites: 3–6 weeks. E-commerce: 4–8 weeks. Apps and custom software: 8–16 weeks depending on scope. You get a written milestone schedule on day one.",
    },
  ] satisfies FaqItem[],
  rightColumn: [
    {
      number: "05/",
      question: "Do you offer post-launch support?",
      answer:
        "Yes. You can continue working directly with me or with V2 Labs Global — the studio I run for larger projects — for ongoing maintenance, performance updates, and new features.",
    },
    {
      number: "06/",
      question: "How do pricing and payments work?",
      answer: `Projects run on a written scope with fixed-scope or milestone-based billing tailored to complexity and timeline. International payments are accepted via ${siteConfig.availability.paymentMethods}.`,
    },
    {
      number: "07/",
      question: "Do we own what you build?",
      answer:
        "Yes. Upon final milestone payment, you receive full ownership of the custom source code, Git repositories, and deployment configurations built for your project.",
    },
  ] satisfies FaqItem[],
};
