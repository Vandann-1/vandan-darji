"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Star, X } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { ReviewForm } from "./ReviewForm";

export function TrustedFounders() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  return (
    <section
      aria-labelledby="trusted-founders-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#141414] text-[#FFFFFF] min-h-[420px] sm:min-h-[480px] flex flex-col justify-between p-8 sm:p-12 lg:p-14">
            {/* Monochrome Studio Background Image */}
            <Image
              src="/images/trusted-founders-bg.jpg"
              alt="Developer working on a laptop in a minimalist workspace"
              fill
              sizes="(max-width: 1340px) 100vw, 1340px"
              className="object-cover object-center grayscale opacity-85 select-none"
            />

            {/* Editorial Left Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20"
            />

            {/* Top / Main Copy */}
            <div className="relative z-10 max-w-2xl space-y-5">
              <h2
                id="trusted-founders-heading"
                className="font-heading text-4xl font-bold tracking-[-0.04em] text-[#FFFFFF] sm:text-[3.25rem] lg:text-[4rem] leading-[1.06]"
              >
                <span className="relative inline-block mr-2.5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 inset-y-[0.04em] -rotate-1 bg-[#70A0F5]"
                  />
                  <span className="relative z-10 px-2 text-[#FFFFFF]">
                    Trusted
                  </span>
                </span>
                <span>by</span>
                <br />
                <span>founders and companies.</span>
              </h2>

              <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/75">
                Client feedback from founders and businesses across web,
                e-commerce, SaaS, and AI builds.
              </p>
            </div>

            {/* Bottom Action Bar */}
            <div className="relative z-10 mt-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFFFFF] border-b border-white/40 pb-1 transition-colors hover:text-[#70A0F5] hover:border-[#70A0F5]"
                >
                  <span>Leave a review</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <Link
                  href="/review"
                  className="text-xs font-medium text-white/60 hover:text-white transition-colors"
                >
                  Open review page
                </Link>
              </div>

              {/* Project & Rating Cluster */}
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="flex items-center -space-x-2 rounded-full bg-[#FFFFFF] p-1.5 shadow-sm"
                >
                  {[
                    { label: "H", bg: "bg-[#171717] text-[#FFFFFF]" },
                    { label: "W", bg: "bg-[#F4F4F2] text-[#171717]" },
                    { label: "A", bg: "bg-[#DBEAFE] text-[#1D4ED8]" },
                    { label: "V2", bg: "bg-[#70A0F5] text-[#171717]" },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FFFFFF] text-[11px] font-bold ${item.bg}`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-white/75">
                    Shipped with founders &amp; teams
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Interactive Review Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E2] pb-4 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#70A0F5]">
                    CLIENT FEEDBACK
                  </p>
                  <h3
                    id="review-modal-title"
                    className="mt-1 font-heading text-2xl font-bold text-[#171717]"
                  >
                    Leave a Review
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close review modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] text-[#171717] transition-colors hover:bg-[#F4F4F2]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ReviewForm />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
