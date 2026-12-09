import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Services } from "@/components/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web Development, Business Systems & Automation, E-commerce Development, and AI & Intelligent Applications by Vandan Darji.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            CAPABILITIES &amp; SOLUTIONS
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Practical Engineering for{" "}
            <span className="bg-[#70A0F5] px-2 py-0.5">Real Problems.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            End-to-end digital solutions combining clean interfaces, scalable
            Python &amp; Next.js backends, and practical AI integration.
          </p>
        </div>
      </section>

      <Services detailed />

      <section className="bg-[#F4F4F2] border-b border-[#E4E4E2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              Have a project scope in mind?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#666666]">
              Share your requirements for either personal consulting or V2 Labs
              Global delivery.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 border border-[#171717] bg-[#70A0F5] px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#DBEAFE]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
