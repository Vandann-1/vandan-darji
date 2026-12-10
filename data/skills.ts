export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillsData = {
  eyebrow: "TECHNICAL STACK",
  heading: "Tools & Stack I Ship With.",
  intro:
    "A production-focused full-stack toolkit spanning Next.js frontends, Django APIs, relational databases, and applied AI workflows.",
  categories: [
    {
      id: "frontend",
      title: "Frontend",
      description: "Fast, accessible, SEO-friendly interfaces built to convert.",
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
      ],
    },
    {
      id: "backend",
      title: "Backend & APIs",
      description: "Secure, scalable server logic and clean APIs.",
      skills: ["Python", "Django", "Django REST Framework", "REST APIs"],
    },
    {
      id: "ai-automation",
      title: "AI & Automation",
      description: "LLM-powered features and workflows that save real time.",
      skills: [
        "LangChain",
        "LLM Integration",
        "Knowledge Retrieval (RAG)",
        "Workflow Automation",
      ],
    },
    {
      id: "database",
      title: "Databases",
      description: "Reliable data modelling for products that grow.",
      skills: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      description: "Smooth deployment, versioning and testing.",
      skills: ["AWS", "Docker", "Vercel", "Git", "GitHub", "Postman"],
    },
    {
      id: "mobile-architecture",
      title: "Mobile & Architecture",
      description: "Cross-platform apps and product-ready system design.",
      skills: ["Flutter", "SaaS Architecture", "Responsive Design"],
    },
  ] satisfies SkillCategory[],
};
