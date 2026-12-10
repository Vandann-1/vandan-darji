import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Services } from "@/components/Services";
import { siteConfig } from "@/data/site";

const servicesTitle = "Services: MVP, Next.js, Django & AI";
const servicesDescription =
  "Hire a full-stack Next.js, Django & AI integration developer for startup MVPs, custom SaaS, e-commerce, and business automation.";

export const metadata: Metadata = {
  title: servicesTitle,
  description: servicesDescription,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/services`,
    title: `${servicesTitle} | ${siteConfig.name}`,
    description: servicesDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${servicesTitle} | ${siteConfig.name}`,
    description: servicesDescription,
    images: [siteConfig.ogImage],
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            SERVICES &amp; DELIVERABLES
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Full-Stack Engineering for{" "}
            <span className="bg-[#70A0F5] px-2 py-0.5">Fast Shipping.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            MVPs, custom web platforms, e-commerce stores, and AI integrations —
            built with Next.js, Django, and direct founder-level execution.
          </p>
        </div>
      </section>

      <Services detailed />

      <section className="bg-[#F4F4F2] border-b border-[#E4E4E2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              Ready to scope your build?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#666666]">
              Send your requirements for solo engineering or delivery through V2
              Labs Global — the studio I run.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 border border-[#171717] bg-[#70A0F5] px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#DBEAFE]"
          >
            <span>Get a project estimate within 24 hours</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
