import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReviewForm } from "@/components/ReviewForm";

export const metadata: Metadata = {
  title: "Leave a Review",
  description:
    "Share feedback and rate your experience working with Vandan Darji and V2 Labs Global.",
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
            Worked with me or V2 Labs Global on a website, e-commerce store,
            SaaS build, or custom software? Leave your rating and a short review
            below.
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
