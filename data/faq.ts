export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const faqData = {
  headingPrefix: "Got",
  headingHighlight: "questions?",
  subtitle:
    "If you have any other questions or need more information, feel free to reach out directly.",
  ctaLabel: "Ask a question",
  leftColumn: [
    {
      number: "01/",
      question: "What services do you offer?",
      answer:
        "Business websites and landing pages, custom e-commerce storefronts, SaaS platforms, CRM/ERP workflow automation, mobile apps, and AI-powered applications.",
    },
    {
      number: "02/",
      question: "What does the engagement process look like?",
      answer:
        "We begin with your 6-step project brief and a discovery call, lock in scope and milestones, ship iterative builds with regular demos, and launch smoothly.",
    },
    {
      number: "03/",
      question: "What tech stack do you use?",
      answer:
        "Next.js, React, TypeScript, and Tailwind CSS for the frontend; Python, Django, Django REST Framework, PostgreSQL, and MongoDB for the backend; Flutter for mobile; and LangChain & LLM APIs for AI.",
    },
    {
      number: "04/",
      question: "How long does a project take?",
      answer:
        "Landing pages: 1–2 weeks. Full websites: 3–6 weeks. E-commerce: 4–8 weeks. Apps and custom software: 8–16 weeks depending on scope. You get a milestone schedule on day one.",
    },
  ] satisfies FaqItem[],
  rightColumn: [
    {
      number: "05/",
      question: "Do you offer post-launch support?",
      answer:
        "Yes — whether working directly with me or with my team at V2 Labs Global, ongoing maintenance, performance updates, and new feature iterations are supported.",
    },
    {
      number: "06/",
      question: "How does pricing work?",
      answer:
        "Every project is scoped transparently around your goals and timeline — either fixed-milestone pricing for defined builds or ongoing retainers for continuous product development.",
    },
    {
      number: "07/",
      question: "Do we own what you build?",
      answer:
        "Yes, 100%. Upon completion, all source code, repositories, design assets, and deployment configurations belong fully to you.",
    },
  ] satisfies FaqItem[],
};
