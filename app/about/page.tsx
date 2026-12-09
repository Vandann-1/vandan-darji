import type { Metadata } from "next";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteConfig.name} — Developer, Entrepreneur, BSc IT at KES Shroff College, and CEO & Founder of ${siteConfig.company.name}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            BACKGROUND &amp; STORY
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Developer.{" "}
            <span className="bg-[#DBEAFE] px-2 py-0.5">Entrepreneur.</span>{" "}
            Builder.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <About showFullLink={false} />
      <Experience />
      <Skills />
    </>
  );
}
