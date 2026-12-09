export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: "Web & SaaS" | "Business Systems" | "AI Applications" | "E-commerce";
  statusLabel: string;
  domainLabel?: string;
  summary: string;
  problemSolved: string;
  architectureHighlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  /**
   * Set liveUrl in data/projects.ts when linking a public deployment or repository.
   */
  liveUrl?: string;
}

export const projectsData = {
  eyebrow: "SELECTED WORK & BLUEPRINTS",
  heading: "Built With Structure & Purpose.",
  intro:
    "Live client builds and product architectures delivered across corporate web platforms, e-commerce storefronts, hospitality/salon websites, and AI systems.",
  items: [
    {
      id: "haridra-food-safety-assurance",
      number: "01",
      title: "Haridra Food Safety Assurance",
      category: "Web & SaaS",
      statusLabel: "Live Client Project",
      domainLabel: "haridra-assurance",
      summary:
        "A corporate web platform for a technical advisory and food safety assurance firm featuring service architecture, training tracks, and consultation workflows.",
      problemSolved:
        "Presents technical advisory capabilities, audit scopes, and structured enquiry pathways in a clear, high-trust digital presence.",
      architectureHighlights: [
        "Hero showcase with multi-track advisory navigation and consultation CTAs",
        "Structured service, training, and compliance resource architecture",
        "Mobile-responsive layout engineered for enterprise clarity",
      ],
      stack: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
      image: "/images/project-haridra.jpg",
      imageAlt: "Haridra Food Safety Assurance website screenshot",
    },
    {
      id: "watchera-hub-ecommerce",
      number: "02",
      title: "WatchEra Hub",
      category: "E-commerce",
      statusLabel: "Live Client Project",
      domainLabel: "watcherahub.com",
      summary:
        "A modern online watch storefront built for clean product presentation, curated collections, catalog browsing, and direct customer enquiries.",
      problemSolved:
        "Delivers a refined digital shopping experience that highlights craftsmanship while simplifying catalog discovery and customer outreach.",
      architectureHighlights: [
        "Editorial hero banner with collection-focused navigation",
        "Structured product catalog, search, and account/cart entry points",
        "Integrated customer contact and mobile-first storefront layout",
      ],
      stack: ["Next.js", "E-commerce", "Tailwind CSS", "UI/UX"],
      image: "/images/project-watchera.jpg",
      imageAlt: "WatchEra Hub e-commerce storefront screenshot",
    },
    {
      id: "allure-salon-mahim",
      number: "03",
      title: "Allure Salon Mahim",
      category: "Business Systems",
      statusLabel: "Live Client Project",
      domainLabel: "allure-salon-mahim",
      summary:
        "An editorial beauty, hair, makeup, and wellness website crafted with refined typography, service exploration, offers, and appointment booking flows.",
      problemSolved:
        "Elevates local brand positioning online while giving clients an effortless path to explore treatments and book appointments.",
      architectureHighlights: [
        "Editorial hero composition paired with crisp service & offer navigation",
        "Dedicated appointment booking call-to-actions and review touchpoints",
        "Warm, responsive layout tuned for mobile and desktop visitors",
      ],
      stack: ["Next.js", "Tailwind CSS", "Booking Flow", "Responsive UI"],
      image: "/images/project-allure.jpg",
      imageAlt: "Allure Salon Mahim website screenshot",
    },
    {
      id: "intelligent-knowledge-assistant",
      number: "04",
      title: "AI Knowledge & Workflow Assistant",
      category: "AI Applications",
      statusLabel: "Architecture Showcase",
      domainLabel: "ai-workflows.app",
      summary:
        "An intelligent retrieval application enabling teams to query internal documentation, SOPs, and structured records in natural language.",
      problemSolved:
        "Reduces time spent searching across scattered internal documents by grounding LLM responses in verified source passages.",
      architectureHighlights: [
        "Document ingestion and chunked vector indexing pipeline",
        "Context-aware retrieval orchestrated with LangChain",
        "Clean web interface for transparent source citations",
      ],
      stack: ["Python", "LangChain", "LLM APIs", "Next.js"],
      image: "/images/project-ai.svg",
      imageAlt: "Architectural preview of AI Knowledge Assistant",
    },
  ] as ProjectItem[],
};
