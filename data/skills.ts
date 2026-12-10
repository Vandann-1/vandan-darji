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
    "A production-tested full-stack toolkit spanning Next.js frontends, Django backends, relational databases, and applied AI integrations.",
  categories: [
    {
      id: "frontend",
      title: "Frontend",
      description: "Fast, responsive, accessible interfaces built for conversion.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      description: "Structured server architecture, auth, and business logic.",
      skills: ["Python", "Django"],
    },
    {
      id: "frameworks-mobile",
      title: "APIs, Mobile & AI",
      description: "REST APIs, cross-platform apps, and LLM orchestration.",
      skills: [
        "Django REST Framework",
        "Flutter",
        "LangChain",
        "Android",
      ],
    },
    {
      id: "database",
      title: "Databases",
      description: "Relational and document schemas built for data integrity.",
      skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"],
    },
    {
      id: "tools",
      title: "Cloud & Delivery",
      description: "Version control, API testing, containers, and deployment.",
      skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "AWS", "Docker"],
    },
    {
      id: "other",
      title: "Core Focus",
      description: "Engineering standards applied across every client build.",
      skills: [
        "MVP Development",
        "REST APIs",
        "SaaS Architecture",
        "AI Integration",
        "Technical SEO",
      ],
    },
  ] satisfies SkillCategory[],
};
