import { skillsData } from "@/data/skills";
import { MotionReveal } from "./MotionReveal";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="hidden md:block border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#E4E4E2]">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
                {skillsData.eyebrow}
              </p>
              <h2
                id="skills-heading"
                className="font-heading text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl leading-[1.1]"
              >
                {skillsData.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#666666]">
              {skillsData.intro}
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillsData.categories.map((category, index) => (
            <MotionReveal key={category.id} delay={index * 0.04}>
              <div className="h-full border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#E4E4E2] pb-3.5">
                    <h3 className="font-heading text-lg font-bold text-[#171717]">
                      {category.title}
                    </h3>
                    <span className="h-2.5 w-2.5 bg-[#70A0F5]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm text-[#666666] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#E4E4E2] bg-[#F4F4F2] px-3 py-1.5 text-xs font-semibold text-[#171717]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
