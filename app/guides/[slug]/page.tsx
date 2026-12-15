import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { guidesData, getGuideBySlug } from "@/data/guides";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return guidesData.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const url = `${siteConfig.siteUrl}/guides/${guide.slug}`;

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    keywords: [guide.primaryKeyword, "Vandan Darji", "V2 Labs Global"],
    authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
    openGraph: {
      type: "article",
      url,
      title: `${guide.metaTitle} | ${siteConfig.name}`,
      description: guide.metaDescription,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      authors: [siteConfig.name],
      images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.metaTitle} | ${siteConfig.name}`,
      description: guide.metaDescription,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const articleUrl = `${siteConfig.siteUrl}/guides/${guide.slug}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.metaDescription,
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
      mainEntityOfPage: articleUrl,
      image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
      author: { "@id": `${siteConfig.siteUrl}/#person` },
      publisher: { "@id": `${siteConfig.siteUrl}/#person` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <article className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        {/* Header */}
        <header className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
          <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
            <Breadcrumbs
              items={[
                { label: "Guides", href: "/guides" },
                { label: guide.title, href: `/guides/${guide.slug}` },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="bg-[#DBEAFE] border border-[#171717] px-2.5 py-1 text-[#171717]">
                {guide.category}
              </span>
              <span className="font-mono text-[#666666]">{guide.readTime}</span>
              <span className="text-[#666666]">· Updated {guide.updatedAt}</span>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#171717] sm:text-5xl leading-[1.1]">
              {guide.title}
            </h1>

            <p className="mt-4 text-sm text-[#666666]">
              By{" "}
              <Link
                href="/about"
                className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
              >
                {siteConfig.name}
              </Link>{" "}
              — Full-Stack Developer &amp; Founder,{" "}
              <a
                href={siteConfig.company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
              >
                {siteConfig.company.name}
              </a>
            </p>
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16 space-y-12">
          {/* Answer-First Summary Box (AEO/GEO) */}
          <div className="border border-[#171717] bg-[#FFFFFF] p-6 sm:p-8 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              QUICK ANSWER
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#171717]">
              {guide.directAnswer}
            </p>
          </div>

          {/* Table of Contents */}
          <nav
            aria-label="Table of Contents"
            className="border border-[#E4E4E2] bg-[#FFFFFF] p-5 sm:p-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
              ON THIS PAGE
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium">
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[#171717] hover:text-[#2563EB] underline underline-offset-4"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#guide-faq"
                  className="text-[#171717] hover:text-[#2563EB] underline underline-offset-4"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </nav>

          {/* Sections */}
          <div className="space-y-12">
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-4">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
                  {section.heading}
                </h2>

                <p className="border-l-2 border-[#70A0F5] pl-4 text-sm sm:text-base font-medium leading-relaxed text-[#171717]">
                  {section.quickAnswer}
                </p>

                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-sm sm:text-base leading-relaxed text-[#666666]"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2 pt-1 text-sm sm:text-base text-[#171717]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#70A0F5]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto border border-[#E4E4E2] bg-[#FFFFFF]">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F4F4F2] border-b border-[#E4E4E2] text-xs uppercase tracking-wider text-[#171717]">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3 font-bold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E4E4E2] text-[#666666]">
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, idx) => (
                              <td
                                key={cell}
                                className={`px-4 py-3 ${
                                  idx === 0
                                    ? "font-semibold text-[#171717]"
                                    : ""
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* FAQ Section */}
          <section id="guide-faq" className="space-y-4 pt-4 border-t border-[#E4E4E2]">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="border border-[#E4E4E2] bg-[#FFFFFF] p-5 sm:p-6 space-y-2"
                >
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#171717]">
                    {faq.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#666666]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Authoritative References & Contextual Internal Links */}
          <aside className="border border-[#E4E4E2] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold text-[#171717]">
              Technical References &amp; Next Steps
            </h2>
            <div className="flex flex-wrap gap-4 text-sm">
              {guide.externalRefs.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#666666] hover:text-[#171717] underline underline-offset-4"
                >
                  <span>{ref.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-[#E4E4E2] flex flex-wrap gap-4 text-sm font-semibold">
              <Link
                href={`/services#${guide.relatedServiceSlug}`}
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
              >
                <span>Explore related service deliverables</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
              >
                <span>View client case studies</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-[#2563EB] underline underline-offset-4 hover:text-[#171717]"
              >
                <span>Request a 24-hour estimate</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#2563EB] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All engineering guides</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
