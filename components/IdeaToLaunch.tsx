"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "./MotionReveal";
import { StartProjectModal } from "./StartProjectModal";

interface IdeaToLaunchProps {
  asPageHero?: boolean;
}

export function IdeaToLaunch({ asPageHero = false }: IdeaToLaunchProps) {
  const [wizardOpen, setWizardOpen] = useState(false);

  const HeadingTag = asPageHero ? "h1" : "h2";

  return (
    <section
      aria-labelledby="idea-to-launch-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Bold Headline */}
            <div className="lg:col-span-7">
              <HeadingTag
                id="idea-to-launch-heading"
                className="font-heading text-4xl font-bold tracking-[-0.045em] text-[#171717] sm:text-5xl lg:text-[3.75rem] leading-[1.06]"
              >
                <span>From </span>
                <span className="relative inline-block mx-1">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 inset-y-[0.04em] -rotate-1 bg-[#70A0F5]"
                  />
                  <span className="relative z-10 px-2 text-[#171717]">
                    idea
                  </span>
                </span>
                <span> to launch</span>
                <br />
                <span>in weeks, not months.</span>
              </HeadingTag>
            </div>

            {/* Right Description + Project Estimate CTA */}
            <div className="lg:col-span-5 space-y-6">
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#666666]">
                Fixed-scope milestones, weekly demos, and direct communication
                with the engineer-founder. Share your brief and get a response{" "}
                {siteConfig.availability.replySla.toLowerCase()}.
              </p>

              <button
                type="button"
                onClick={() => setWizardOpen(true)}
                className="inline-flex h-14 items-center gap-3 rounded-xl bg-[#191919] px-6 text-sm font-semibold text-[#FFFFFF] transition duration-300 hover:-translate-y-0.5 hover:bg-black"
              >
                <Layers className="h-4 w-4 text-[#70A0F5]" aria-hidden="true" />
                <span>Get a project estimate in 24h</span>
              </button>
            </div>
          </div>
        </MotionReveal>
      </div>

      <StartProjectModal
        open={wizardOpen}
        onClose={() => setWizardOpen(false)}
      />
    </section>
  );
}
