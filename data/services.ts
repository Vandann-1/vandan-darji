export type ServiceIconName =
  | "code"
  | "workflow"
  | "shopping-bag"
  | "sparkles"
  | "search";

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  extendedDescription: string;
  technologies: string[];
  deliverables: string[];
  icon: ServiceIconName;
}

export const servicesData = {
  eyebrow: "SERVICES",
  heading: "What I Can Help You Ship.",
  intro:
    "Focused full-stack engineering for founders and businesses that need production software shipped fast — without agency bloat.",
  items: [
    {
      number: "01",
      slug: "web-development",
      title: "MVP & Full-Stack Web Apps",
      shortDescription:
        "Production Next.js & Django web apps, startup MVPs, and high-converting marketing sites built to scale.",
      extendedDescription:
        "I take your product from spec to live deployment with clean TypeScript/Next.js frontends, Django backends, authentication, and technical SEO baked in from day one.",
      technologies: ["Next.js", "React", "TypeScript", "Django"],
      deliverables: [
        "Startup MVPs ready for first users & investors",
        "High-speed marketing & SaaS landing pages",
        "Clean, documented React & Next.js codebases",
        "Technical SEO, analytics & Core Web Vitals tuning",
      ],
      icon: "code",
    },
    {
      number: "02",
      slug: "business-systems-automation",
      title: "Custom SaaS, CRM & Automation",
      shortDescription:
        "Internal operations tools, booking platforms, custom CRMs, and Django APIs that eliminate manual work.",
      extendedDescription:
        "I replace fragile spreadsheets and disconnected tools with role-based dashboards, PostgreSQL data models, and reliable Django REST APIs.",
      technologies: ["Python", "Django REST Framework", "PostgreSQL"],
      deliverables: [
        "Custom CRM, ERP & client portals",
        "Booking, scheduling & workflow automation",
        "REST APIs & third-party webhook integrations",
        "Role-based permissions & relational data models",
      ],
      icon: "workflow",
    },
    {
      number: "03",
      slug: "ecommerce-development",
      title: "E-Commerce Development",
      shortDescription:
        "Fast, conversion-focused online stores with clean catalog management and global payment flows.",
      extendedDescription:
        "I build custom Next.js and Shopify storefronts engineered for mobile shoppers, fast checkout, and straightforward inventory management.",
      technologies: ["Next.js", "Shopify", "WordPress"],
      deliverables: [
        "Custom storefronts & curated product catalogs",
        "Stripe, PayPal & multi-currency checkout flows",
        "Order, inventory & admin dashboard setup",
        "Mobile-first product discovery & SEO structure",
      ],
      icon: "shopping-bag",
    },
    {
      number: "04",
      slug: "ai-intelligent-applications",
      title: "AI Integrations & LLM Workflows",
      shortDescription:
        "Practical AI features — document Q&A, RAG pipelines, and workflow agents wired into your product.",
      extendedDescription:
        "I integrate LLMs with your real business data using Python and LangChain so your team and customers get fast, grounded answers inside your existing app.",
      technologies: ["Python", "LLM APIs", "LangChain"],
      deliverables: [
        "RAG document search & knowledge assistants",
        "LLM-powered workflow & support automation",
        "Custom Python AI microservices & APIs",
        "Guardrails, source citations & usage logging",
      ],
      icon: "sparkles",
    },
    {
      number: "05",
      slug: "google-business-profile-seo",
      title: "Google Business Profile & SEO",
      shortDescription:
        "Google Business Profile setup, local Google Maps ranking, and technical SEO built to turn searches into leads.",
      extendedDescription:
        "I set up, verify, and optimize your Google Business Profile alongside technical, on-page, and schema SEO so your business ranks higher on Google Search and Google Maps.",
      technologies: [
        "Google Business Profile",
        "Technical SEO",
        "Schema.org",
        "Search Console",
      ],
      deliverables: [
        "Google Business Profile setup, verification & Maps ranking",
        "Local keyword targeting, citations & review growth workflows",
        "Technical SEO, Core Web Vitals & Search Console indexing",
        "Structured data (Schema.org), sitemaps & conversion tracking",
      ],
      icon: "search",
    },
  ] satisfies ServiceItem[],
};
