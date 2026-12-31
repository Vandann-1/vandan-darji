import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/About";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Experience } from "@/components/Experience";
import { FindMeOn } from "@/components/FindMeOn";
import { siteConfig } from "@/data/site";

const aboutTitle = "About — Freelance Software & Systems Developer";
const aboutDescription =
  "Meet Vandan Darji, freelance software & systems developer and founder of V2 Labs Global. Explore 25+ shipped custom software, web, SaaS, e-commerce, and AI builds.";

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    url: `${siteConfig.siteUrl}/about`,
    title: `${aboutTitle} | ${siteConfig.name}`,
    description: aboutDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${aboutTitle} | ${siteConfig.name}`,
    description: aboutDescription,
    images: [siteConfig.ogImage],
  },
};

const aboutStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteConfig.siteUrl}/about`,
  mainEntity: { "@id": `${siteConfig.siteUrl}/#person` },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutStructuredData) }}
      />
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <Breadcrumbs items={[{ label: "About", href: "/about" }]} />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            BACKGROUND &amp; APPROACH · {siteConfig.location.display.toUpperCase()}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Full-Stack Engineer.{" "}
            <span className="bg-[#DBEAFE] px-2 py-0.5">Founder.</span>{" "}
            Builder.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Explore Next.js, Django &amp; AI services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Browse client case studies</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Read engineering blogs</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <About />
      <Experience />
      <FindMeOn />
    </>
  );
}
