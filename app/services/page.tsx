import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buttonStyles } from "@/components/buttonStyles";
import { Services } from "@/components/Services";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/data/site";

const servicesTitle = "Custom Software, Systems, SaaS & Web Services";
const servicesDescription =
  "Hire freelance software & systems developer Vandan Darji for custom software, business systems, startup MVPs, SaaS CRMs, e-commerce, AI integrations, and Google Business Profile & SEO.";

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

const servicesStructuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Full-Stack & AI Development Services",
  itemListElement: servicesData.items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "Service",
      name: item.title,
      description: item.extendedDescription,
      url: `${siteConfig.siteUrl}/services#${item.slug}`,
      provider: { "@id": `${siteConfig.siteUrl}/#person` },
      areaServed: ["IN", "US", "GB", "CA", "AU", "AE", "EU"],
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesStructuredData),
        }}
      />
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            SERVICES &amp; DELIVERABLES
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Full-Stack Web, SaaS &amp;{" "}
            <span className="bg-[#70A0F5] px-2 py-0.5">AI Services.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            Production web platforms, custom SaaS CRMs, e-commerce storefronts,
            applied AI integrations, and Google Business Profile &amp; SEO —
            engineered directly by Vandan Darji and V2 Labs Global with weekly
            staging demos.
          </p>
        </div>
      </section>

      <Services detailed />

      {/* Answer-First AEO/GEO Section */}
      <section className="border-b border-[#E4E4E2] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
              DELIVERY MODEL &amp; COMPARISON
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              How does direct founder-led engineering compare to an agency?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#666666]">
              Working directly with a senior full-stack engineer eliminates
              agency account-manager handoffs and markup while keeping
              production code quality high. You get a written milestone scope,
              weekly staging demos, 100% source-code ownership, and replies
              within one business day—plus optional studio capacity via V2 Labs
              Global when larger builds require it.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#E4E4E2]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4F4F2] border-b border-[#E4E4E2] text-xs uppercase tracking-wider text-[#171717]">
                <tr>
                  <th className="px-4 py-3 font-bold">Criteria</th>
                  <th className="px-4 py-3 font-bold">
                    Vandan Darji / V2 Labs Global
                  </th>
                  <th className="px-4 py-3 font-bold">Traditional Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E2] text-[#666666]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#171717]">
                    Communication
                  </td>
                  <td className="px-4 py-3">
                    Direct with the lead engineer-founder
                  </td>
                  <td className="px-4 py-3">
                    Account managers &amp; multi-layer handoffs
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#171717]">
                    Typical MVP Timeline
                  </td>
                  <td className="px-4 py-3">
                    1–2 wks landing · 4–8 wks MVP / e-commerce
                  </td>
                  <td className="px-4 py-3">8–20+ weeks with discovery bloat</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#171717]">
                    Core Stack
                  </td>
                  <td className="px-4 py-3">
                    Next.js, TypeScript, Django, PostgreSQL, LangChain
                  </td>
                  <td className="px-4 py-3">
                    Mixed junior outsourcing or rigid templates
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#171717]">
                    Code &amp; IP Ownership
                  </td>
                  <td className="px-4 py-3">
                    100% Git repository &amp; deployment ownership
                  </td>
                  <td className="px-4 py-3">
                    Often tied to agency retainers
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-5 text-sm font-semibold">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>See live case studies built with this stack</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Read MVP &amp; RAG architecture blogs</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/review"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Submit client feedback</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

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
            className={`${buttonStyles.primary} shrink-0`}
          >
            <span>Get a project estimate within 24 hours</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
