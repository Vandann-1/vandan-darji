import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewForm } from "@/components/ReviewForm";
import { siteConfig } from "@/data/site";

const reviewTitle = "Client Reviews, Feedback & Outcomes";
const reviewDescription =
  "Share your review or feedback for Vandan Darji and V2 Labs Global across Next.js web apps, custom SaaS, e-commerce, and AI integration builds.";

export const metadata: Metadata = {
  title: reviewTitle,
  description: reviewDescription,
  alternates: {
    canonical: "/review",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/review`,
    title: `${reviewTitle} | ${siteConfig.name}`,
    description: reviewDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${reviewTitle} | ${siteConfig.name}`,
    description: reviewDescription,
    images: [siteConfig.ogImage],
  },
};

export default function ReviewPage() {
  return (
    <>
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
          <Breadcrumbs items={[{ label: "Reviews", href: "/review" }]} />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#666666] hover:text-[#171717] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#171717] sm:text-5xl leading-[1.08]">
            Client Reviews &amp;{" "}
            <span className="bg-[#70A0F5] px-2.5 py-0.5">Feedback.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666]">
            Worked with me or V2 Labs Global (the studio I run) on a web app,
            e-commerce store, SaaS MVP, or AI integration? Leave your rating and
            a short review below, or explore{" "}
            <Link
              href="/projects"
              className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              shipped case studies
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-[#F4F4F2]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16 space-y-6">
          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-10 shadow-sm">
            <ReviewForm />
          </div>
          <div className="flex flex-wrap gap-5 text-sm font-semibold">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>View engineering services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-[#171717] underline underline-offset-4 hover:text-[#2563EB]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
