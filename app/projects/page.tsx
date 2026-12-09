import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore solution architectures and digital product blueprints by Vandan Darji across SaaS, business automation, e-commerce, and AI.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            PORTFOLIO &amp; ARCHITECTURES
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Systems Designed to{" "}
            <span className="bg-[#DBEAFE] px-2 py-0.5">Move Forward.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            Selected architectures across SaaS platforms, business automation,
            headless commerce, and AI-powered applications.
          </p>
        </div>
      </section>

      <Projects showFilters />

      <section className="bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              Looking to build a custom product?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#666666]">
              Let&apos;s discuss architecture, timeline, and delivery options.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 border border-[#171717] bg-[#70A0F5] px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#DBEAFE]"
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
