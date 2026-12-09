import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
      <div className="max-w-xl border border-[#171717] bg-[#FFFFFF] p-8 sm:p-12 space-y-5">
        <span className="inline-block bg-[#70A0F5] border border-[#171717] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#171717]">
          404 — Page Not Found
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#171717]">
          This route doesn&apos;t exist.
        </h1>
        <p className="text-base text-[#666666] leading-relaxed">
          The page you requested may have moved or is unavailable. Return to
          the homepage to explore Vandan Darji&apos;s work and V2 Labs Global.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#171717] bg-[#70A0F5] px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#DBEAFE]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
