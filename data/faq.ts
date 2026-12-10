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
      question: "What can I hire you to build?",
      answer:
        "I build startup MVPs, SaaS web apps, custom e-commerce storefronts, internal CRM/ERP tools, and AI integrations (RAG, document Q&A, LLM workflows) using Next.js and Django.",
    },
    {
      number: "02/",
      question: "How does your process & timezone overlap work?",
      answer: `We start with a 20-minute discovery call and a written scope. I ship weekly milestones with live staging demos, async Loom/Slack updates, and ${siteConfig.availability.timezoneOverlap} overlap for US, UK, EU, UAE, Canada, and Australia teams.`,
    },
    {
      number: "03/",
      question: "What tech stack do you use?",
      answer:
        "Next.js, React, TypeScript, and Tailwind CSS on the frontend; Python, Django, Django REST Framework, and PostgreSQL/MongoDB on the backend; Flutter for mobile; and LangChain with OpenAI/LLM APIs for AI features.",
    },
    {
      number: "04/",
      question: "How fast can you ship a project?",
      answer:
        "Marketing sites take 1–2 weeks. Custom web platforms and e-commerce builds take 3–6 weeks. Full SaaS MVPs or AI-integrated apps typically ship in 4–10 weeks, with a clear milestone schedule before we start.",
    },
  ] satisfies FaqItem[],
  rightColumn: [
    {
      number: "05/",
      question: "Do you offer post-launch support?",
      answer:
        "Yes. After launch, you can work directly with me or with V2 Labs Global — the studio I run — on a monthly retainer or per-sprint basis for updates, monitoring, and new features.",
    },
    {
      number: "06/",
      question: "How do pricing, contracts, and payments work?",
      answer: `Projects run on a written contract with fixed-scope, milestone-based billing (starting at [ADD STARTING PRICE RANGE IN USD]) or monthly retainers for ongoing builds. International payments are accepted via ${siteConfig.availability.paymentMethods}.`,
    },
    {
      number: "07/",
      question: "Who owns the code and IP?",
      answer:
        "You own 100% of the IP. Upon milestone payment, all source code, Git repositories, design files, and cloud deployment configurations belong exclusively to you.",
    },
  ] satisfies FaqItem[],
};
