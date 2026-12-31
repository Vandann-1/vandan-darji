import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buttonStyles } from "@/components/buttonStyles";
import { guidesData } from "@/data/guides";
import { siteConfig } from "@/data/site";

const blogsTitle = "Product Engineering, MVP & AI Blogs";
const blogsDescription =
  "Practical engineering blogs by Vandan Darji covering startup MVP timelines, scalable SaaS architecture, and cited RAG AI workflows.";

export const metadata: Metadata = {
  title: blogsTitle,
  description: blogsDescription,
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/blogs`,
    title: `${blogsTitle} | ${siteConfig.name}`,
    description: blogsDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${blogsTitle} | ${siteConfig.name}`,
    description: blogsDescription,
    images: [siteConfig.ogImage],
  },
};

const blogsStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: blogsTitle,
  description: blogsDescription,
  url: `${siteConfig.siteUrl}/blogs`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: guidesData.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteConfig.siteUrl}/blogs/${post.slug}`,
      name: post.title,
    })),
  },
};

export default function BlogsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogsStructuredData),
        }}
      />
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <Breadcrumbs items={[{ label: "Blogs", href: "/blogs" }]} />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            ENGINEERING PLAYBOOKS &amp; ARCHITECTURE
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Product Engineering, MVP &amp;{" "}
            <span className="bg-[#70A0F5] px-2 py-0.5">AI Blogs.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            Direct, zero-fluff engineering articles for startup founders and
            growing teams planning MVPs, custom SaaS CRMs, and production RAG
            workflows.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {guidesData.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-8 transition-colors hover:border-[#171717]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="bg-[#DBEAFE] border border-[#171717] px-2.5 py-1 text-[#171717]">
                      {post.category}
                    </span>
                    <span className="font-mono text-[#666666]">
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-heading text-xl sm:text-2xl font-bold leading-snug text-[#171717]">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-[#666666]">
                    {post.directAnswer}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E4E4E2] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666666]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Updated {post.updatedAt}</span>
                  </span>

                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#171717] hover:text-[#2563EB] transition-colors"
                  >
                    <span>Read article</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#E4E4E2]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Need hands-on engineering for your build?
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#666666]">
              Explore{" "}
              <Link
                href="/services"
                className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
              >
                full-stack &amp; AI services
              </Link>{" "}
              or{" "}
              <Link
                href="/projects"
                className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
              >
                shipped case studies
              </Link>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className={`${buttonStyles.primary} shrink-0`}
          >
            <span>Get a 24-hour estimate</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
