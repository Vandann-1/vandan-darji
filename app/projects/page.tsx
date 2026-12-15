import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buttonStyles } from "@/components/buttonStyles";
import { Projects } from "@/components/Projects";
import { projectsData } from "@/data/projects";
import {
  siteConfig,
  getBookingHref,
  isExternalBookingConfigured,
} from "@/data/site";

const projectsTitle = "Next.js, E-Commerce & AI Case Studies";
const projectsDescription =
  "Explore production Next.js, Django, e-commerce & RAG AI case studies shipped by Vandan Darji and V2 Labs Global across SaaS and local businesses.";

export const metadata: Metadata = {
  title: projectsTitle,
  description: projectsDescription,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/projects`,
    title: `${projectsTitle} | ${siteConfig.name}`,
    description: projectsDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${projectsTitle} | ${siteConfig.name}`,
    description: projectsDescription,
    images: [siteConfig.ogImage],
  },
};

const projectsStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: projectsTitle,
  description: projectsDescription,
  url: `${siteConfig.siteUrl}/projects`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projectsData.items.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: `${project.summary} ${project.problemSolved}`,
        keywords: project.stack.join(", "),
        creator: { "@id": `${siteConfig.siteUrl}/#person` },
      },
    })),
  },
};

export default function ProjectsPage() {
  const bookingHref = getBookingHref();
  const externalBooking = isExternalBookingConfigured();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsStructuredData),
        }}
      />
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }]} />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            CASE STUDIES &amp; ARCHITECTURES
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Next.js, E-Commerce &amp; AI{" "}
            <span className="bg-[#DBEAFE] px-2 py-0.5">Case Studies.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            Client builds and product architectures across corporate platforms,
            e-commerce, booking flows, and applied AI workflows.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Compare MVP &amp; AI service packages</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Read architecture deep-dives</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Projects showFilters />

      <section className="bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              Planning an MVP, store, or AI build?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#666666]">
              Let&apos;s review your scope, timeline, and fixed-milestone pricing.
            </p>
          </div>
          {externalBooking ? (
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.primary} shrink-0`}
            >
              <span>Book a free 20-min call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={bookingHref}
              className={`${buttonStyles.primary} shrink-0`}
            >
              <span>Book a free 20-min call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
