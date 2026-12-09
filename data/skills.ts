export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillsData = {
  eyebrow: "TECHNICAL CAPABILITIES",
  heading: "Tools & Stack I Build With.",
  intro:
    "A practical, full-stack toolkit spanning modern frontend interfaces, robust Python backends, databases, and applied AI workflows.",
  categories: [
    {
      id: "frontend",
      title: "Frontend",
      description: "Responsive, accessible interfaces and editorial web experiences.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React (Intermediate)",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      description: "Structured server logic and scalable application foundations.",
      skills: ["Python", "Django"],
    },
    {
      id: "frameworks-mobile",
      title: "Frameworks & Mobile",
      description: "API frameworks, cross-platform mobile, and AI orchestration.",
      skills: [
        "Django REST Framework",
        "Flutter",
        "LangChain",
        "Android (Basics)",
      ],
    },
    {
      id: "database",
      title: "Database",
      description: "Relational and document data modelling for reliable storage.",
      skills: ["MySQL", "PostgreSQL", "SQLite", "MongoDB"],
    },
    {
      id: "tools",
      title: "Tools & Cloud",
      description: "Version control, API testing, containers, and deployment.",
      skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "AWS", "Docker"],
    },
    {
      id: "other",
      title: "Architecture & Focus",
      description: "System design principles applied across client and product builds.",
      skills: [
        "REST APIs",
        "SaaS Architecture",
        "AI Integration",
        "Responsive Design",
      ],
    },
  ] satisfies SkillCategory[],
};
