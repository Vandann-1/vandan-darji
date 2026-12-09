export type ServiceIconName = "code" | "workflow" | "shopping-bag" | "sparkles";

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
  heading: "Solutions I Can Help You Build.",
  intro:
    "Focused digital engineering designed to solve operational bottlenecks, launch products cleanly, and support long-term business growth.",
  items: [
    {
      number: "01",
      slug: "web-development",
      title: "Web Development",
      shortDescription:
        "Business websites, landing pages, personal portfolios, custom web applications and responsive experiences.",
      extendedDescription:
        "From high-clarity company flagships to full-stack web applications, every interface is engineered for speed, accessibility, and maintainable code structure.",
      technologies: ["Next.js", "React", "Tailwind CSS", "Django"],
      deliverables: [
        "Responsive marketing & brand websites",
        "Custom full-stack web applications",
        "Component systems & clean UI architecture",
        "SEO-ready & performance-tuned builds",
      ],
      icon: "code",
    },
    {
      number: "02",
      slug: "business-systems-automation",
      title: "Business Systems & Automation",
      shortDescription:
        "CRM, ERP, booking systems, workflow automation and custom business management platforms.",
      extendedDescription:
        "Tailored internal tools and operational backends that replace scattered spreadsheets with structured databases, role-based access, and reliable APIs.",
      technologies: ["Python", "Django REST Framework", "PostgreSQL"],
      deliverables: [
        "Custom CRM & lead-tracking platforms",
        "Scheduling, booking & operations portals",
        "REST API design & third-party integrations",
        "Structured relational database modelling",
      ],
      icon: "workflow",
    },
    {
      number: "03",
      slug: "ecommerce-development",
      title: "E-commerce Development",
      shortDescription:
        "Online stores, product management, payment integrations and scalable commerce experiences.",
      extendedDescription:
        "Conversion-focused digital storefronts built for smooth product discovery, reliable checkout flows, and straightforward catalog administration.",
      technologies: ["Next.js", "Shopify", "WordPress"],
      deliverables: [
        "Custom storefronts & product catalogs",
        "Checkout & payment gateway integration",
        "Inventory & order management setup",
        "Mobile-first shopping experiences",
      ],
      icon: "shopping-bag",
    },
    {
      number: "04",
      slug: "ai-intelligent-applications",
      title: "AI & Intelligent Applications",
      shortDescription:
        "AI-powered applications, LLM integrations, knowledge retrieval and intelligent workflows.",
      extendedDescription:
        "Practical AI systems built around real business data — connecting language models with retrieval pipelines and structured application workflows.",
      technologies: ["Python", "LLM APIs", "LangChain"],
      deliverables: [
        "Document Q&A & knowledge retrieval systems",
        "LLM-assisted workflow automation",
        "Custom AI API services & prompt pipelines",
        "Seamless integration into existing web apps",
      ],
      icon: "sparkles",
    },
  ] satisfies ServiceItem[],
};
