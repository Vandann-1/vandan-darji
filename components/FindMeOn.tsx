import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "./MotionReveal";
import { PlatformIcon } from "./SocialIcons";

export function FindMeOn() {
  return (
    <section
      id="find-me-on"
      aria-labelledby="find-me-on-heading"
      className="border-b border-[#E4E4E2] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <MotionReveal>
          <div className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
                CONNECT ACROSS PLATFORMS
              </p>
              <h2
                id="find-me-on-heading"
                className="font-heading text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl leading-[1.08]"
              >
                Find Me{" "}
                <span className="bg-[#70A0F5] px-2.5 py-0.5 text-[#171717]">
                  On.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#666666]">
              Hire me directly on Upwork or follow along as I build and ship
              software, SaaS systems, and AI products.
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.findMePlatforms.map((platform, idx) => (
            <MotionReveal key={platform.id} delay={idx * 0.04}>
              <a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#F4F4F2]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717] hover:bg-[#FFFFFF] hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] text-[#171717] transition-colors group-hover:border-[#70A0F5] group-hover:bg-[#70A0F5] group-hover:text-[#171717]">
                    <PlatformIcon id={platform.id} className="h-5 w-5" />
                  </span>

                  <ArrowUpRight
                    className="h-4 w-4 text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171717]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-[#171717]">
                      {platform.label}
                    </h3>
                    <span className="font-mono text-[11px] font-medium text-[#2563EB]">
                      {platform.handle}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#666666]">
                    {platform.description}
                  </p>
                </div>
              </a>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
