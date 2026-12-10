import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReviewForm } from "@/components/ReviewForm";
import { siteConfig } from "@/data/site";

const reviewTitle = "Client Reviews & Feedback";
const reviewDescription =
  "Read client feedback or submit a review for Vandan Darji and V2 Labs Global across web, e-commerce, SaaS, and AI builds.";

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
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#666666] hover:text-[#171717] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#171717] sm:text-5xl leading-[1.08]">
            Share Your{" "}
            <span className="bg-[#70A0F5] px-2.5 py-0.5">Feedback.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666]">
            Worked with me or V2 Labs Global (the studio I run) on a web app,
            e-commerce store, SaaS MVP, or AI integration? Leave your rating and
            a short review below.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F4F2]">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-10 shadow-sm">
            <ReviewForm />
          </div>
        </div>
      </section>
    </>
  );
}
