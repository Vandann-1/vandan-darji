import { ArrowUpRight, CheckCircle2, CalendarClock } from "lucide-react";
import { experienceData } from "@/data/experience";
import { MotionReveal } from "./MotionReveal";

export function Experience() {
  const { featured, additional } = experienceData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E4E4E2]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
              {experienceData.eyebrow}
            </p>
            <h2
              id="experience-heading"
              className="font-heading text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl leading-[1.1]"
            >
              Building Beyond{" "}
              <span className="bg-[#70A0F5] px-2 py-0.5">Development.</span>
            </h2>
          </div>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured Leadership Block: V2 Labs Global */}
          <MotionReveal className="lg:col-span-7">
            <article className="h-full border border-[#171717] bg-[#FFFFFF] p-7 sm:p-10 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E2] pb-5">
                  <div>
                    <span className="inline-block bg-[#70A0F5] border border-[#171717] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#171717]">
                      {featured.role}
                    </span>
                    <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-[#171717]">
                      {featured.organization}
                    </h3>
                  </div>
                  <span className="border border-[#E4E4E2] bg-[#F4F4F2] px-3 py-1 text-xs font-semibold text-[#666666]">
                    {featured.period}
                  </span>
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-[#171717]">
                  {featured.description}
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666]">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2.5">
                    {featured.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#171717]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {featured.ctaHref && (
                <div className="mt-8 pt-6 border-t border-[#E4E4E2]">
                  <a
                    href={featured.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#70A0F5] px-6 py-3.5 text-sm font-semibold text-[#171717] border border-[#171717] transition-colors hover:bg-[#DBEAFE]"
                  >
                    <span>{featured.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          </MotionReveal>

          {/* Additional Experience Column: WebProarts Internship */}
          <MotionReveal className="lg:col-span-5" delay={0.08}>
            <div className="flex h-full flex-col gap-6">
              {additional.map((entry) => (
                <article
                  key={entry.id}
                  className="flex-1 border border-[#E4E4E2] bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3 border-b border-[#E4E4E2] pb-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#666666]">
                          {entry.locationOrType}
                        </p>
                        <h3 className="mt-1.5 font-heading text-2xl font-bold text-[#171717]">
                          {entry.organization}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[#171717]">
                          {entry.role}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 border border-[#E4E4E2] bg-[#F4F4F2] px-3 py-1.5 text-xs font-medium text-[#666666]">
                      <CalendarClock className="h-3.5 w-3.5 text-[#171717]" aria-hidden="true" />
                      <span>{entry.period}</span>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-[#666666]">
                      {entry.description}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#666666]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#70A0F5]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border-t border-[#E4E4E2] pt-4 text-xs text-[#666666]">
                    Dates and internship details are configured as editable
                    entries inside{" "}
                    <code className="bg-[#F4F4F2] px-1.5 py-0.5 text-[#171717]">
                      data/experience.ts
                    </code>
                    .
                  </p>
                </article>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
