"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData, type ProjectItem } from "@/data/projects";
import { MotionReveal } from "./MotionReveal";

interface ProjectsProps {
  showFilters?: boolean;
  limit?: number;
}

const categories: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Web & SaaS",
  "Business Systems",
  "AI Applications",
  "E-commerce",
];

export function Projects({ showFilters = false, limit }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectItem["category"]
  >("All");

  const filtered =
    selectedCategory === "All"
      ? projectsData.items
      : projectsData.items.filter((p) => p.category === selectedCategory);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#E4E4E2]">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
                {projectsData.eyebrow}
              </p>
              <h2
                id="projects-heading"
                className="font-heading text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl leading-[1.1]"
              >
                {projectsData.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#666666]">
              {projectsData.intro}
            </p>
          </div>
        </MotionReveal>

        {showFilters && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                    active
                      ? "bg-[#70A0F5] text-[#171717] border-[#171717]"
                      : "bg-[#F4F4F2] text-[#666666] border-[#E4E4E2] hover:border-[#171717] hover:text-[#171717]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <MotionReveal key={project.id} delay={index * 0.05}>
              <article className="flex h-full flex-col border border-[#E4E4E2] bg-[#FFFFFF] transition-colors hover:border-[#171717]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E4E4E2] bg-[#F4F4F2]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="bg-[#171717] px-2.5 py-1 text-xs font-bold text-[#F4F4F2]">
                      {project.number}
                    </span>
                    <span className="bg-[#DBEAFE] border border-[#171717] px-2.5 py-1 text-xs font-semibold text-[#171717]">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666]">
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171717]">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#666666]">
                      {project.summary}
                    </p>

                    <div className="border-l-2 border-[#70A0F5] pl-3.5 text-sm text-[#171717]">
                      <span className="font-semibold">Focus: </span>
                      <span className="text-[#666666]">
                        {project.problemSolved}
                      </span>
                    </div>

                    <ul className="space-y-1.5 pt-1 text-sm text-[#666666]">
                      {project.architectureHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#171717]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E4E4E2] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#E4E4E2] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#171717]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#171717] hover:underline underline-offset-4"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={`/contact?subject=${encodeURIComponent(
                          `Inquiry regarding ${project.title}`
                        )}`}
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#171717] hover:underline underline-offset-4"
                      >
                        <span>Build Similar</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>

        {!showFilters && (
          <div className="mt-10 flex justify-start">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-[#171717] bg-[#70A0F5] px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#DBEAFE]"
            >
              <span>View All Solution Blueprints</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
