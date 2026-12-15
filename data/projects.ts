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
  eyebrow: "SELECTED CASE STUDIES",
  heading: "Shipped Work & Architectures.",
  intro:
    "Production websites, e-commerce storefronts, booking platforms, and AI systems — structured by problem, build, stack, and outcome.",
  items: [
    {
      id: "haridra-food-safety-assurance",
      number: "01",
      title: "Haridra Food Safety Assurance",
      category: "Web & SaaS",
      statusLabel: "Live Client Project",
      domainLabel: "haridra-assurance",
      summary:
        "Problem: Needed a credible digital presence to organize technical food-safety advisory services, training tracks, and enterprise audit enquiries.",
      problemSolved:
        "Delivered a structured digital advisory hub that organizes compliance tracks and routes enterprise audit inquiries directly to the team.",
      architectureHighlights: [
        "Built a structured multi-track service and compliance resource architecture",
        "Designed clear consultation CTAs and audit enquiry pathways",
        "Engineered a responsive, fast-loading Next.js UI for enterprise buyers",
      ],
      stack: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
      image: "/images/project-haridra.jpg",
      imageAlt:
        "Haridra Food Safety Assurance corporate advisory website built with Next.js",
    },
    {
      id: "watchera-hub-ecommerce",
      number: "02",
      title: "WatchEra Hub",
      category: "E-commerce",
      statusLabel: "Live Client Project",
      domainLabel: "watcherahub.com",
      summary:
        "Problem: Required a fast online storefront to showcase curated watch collections, simplify catalog browsing, and capture direct buyer enquiries.",
      problemSolved:
        "Launched a fast, mobile-ready watch storefront with collection discovery, structured product pages, and direct buyer inquiry flows.",
      architectureHighlights: [
        "Built an editorial storefront with collection-led navigation and search",
        "Implemented product catalog structure with cart and account entry points",
        "Optimized mobile product browsing and direct customer contact flows",
      ],
      stack: ["Next.js", "E-commerce", "Tailwind CSS", "UI/UX"],
      image: "/images/project-watchera.jpg",
      imageAlt:
        "WatchEra Hub e-commerce watch storefront built with Next.js and Tailwind CSS",
    },
    {
      id: "allure-salon-mahim",
      number: "03",
      title: "Allure Salon Mahim",
      category: "Business Systems",
      statusLabel: "Live Client Project",
      domainLabel: "allure-salon-mahim",
      summary:
        "Problem: Needed to elevate brand positioning online and give local clients a direct way to browse treatments, offers, and book appointments.",
      problemSolved:
        "Established a mobile-first local service showcase enabling clients to browse treatment menus, offers, and book appointments directly.",
      architectureHighlights: [
        "Built an editorial service showcase highlighting hair, makeup, and wellness menus",
        "Integrated clear appointment booking CTAs, promotional offers, and review flows",
        "Tuned responsive layouts for high mobile conversion from local search",
      ],
      stack: ["Next.js", "Tailwind CSS", "Booking Flow", "Responsive UI"],
      image: "/images/project-allure.jpg",
      imageAlt:
        "Allure Salon Mahim booking and services website built with Next.js",
    },
    {
      id: "intelligent-knowledge-assistant",
      number: "04",
      title: "AI Knowledge & Workflow Assistant",
      category: "AI Applications",
      statusLabel: "Architecture Blueprint",
      domainLabel: "ai-workflows.app",
      summary:
        "Problem: Teams lose hours hunting across scattered SOPs, internal docs, and records instead of getting direct, verifiable answers.",
      problemSolved:
        "Built a cited RAG retrieval architecture across internal SOPs and records so teams can verify every AI answer against source passages.",
      architectureHighlights: [
        "Built a document ingestion and chunked vector indexing pipeline",
        "Orchestrated context-aware retrieval with LangChain and LLM APIs",
        "Created a clean Next.js chat interface displaying cited source passages",
      ],
      stack: ["Python", "LangChain", "LLM APIs", "Next.js"],
      image: "/images/project-ai.svg",
      imageAlt:
        "Architecture diagram of AI Knowledge and Workflow Assistant using Python, LangChain, and Next.js",
    },
  ] as ProjectItem[],
};
