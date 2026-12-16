"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buttonStyles } from "@/components/buttonStyles";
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
                className="font-heading text-[2.5rem] font-bold tracking-[-0.045em] text-[#171717] sm:text-[3.25rem] lg:text-[4.25rem] leading-[1.06]"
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
                Written scope, milestone billing, weekly demos, and a reply{" "}
                {siteConfig.availability.replySla.toLowerCase()} — working
                directly with the engineer-founder.
              </p>

              <button
                type="button"
                onClick={() => setWizardOpen(true)}
                className={buttonStyles.primary}
              >
                <Layers className="h-4 w-4 text-[#171717]" aria-hidden="true" />
                <span>Get a project estimate within 24 hours</span>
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
