"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { faqData, type FaqItem } from "@/data/faq";
import { getBookingHref, isExternalBookingConfigured } from "@/data/site";
import { MotionReveal } from "./MotionReveal";

function FaqCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-xl border border-[#E4E4E2]/80 bg-[#FFFFFF] transition-colors hover:border-[#70A0F5]/60">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
      >
        <span className="flex items-center gap-3.5 text-sm sm:text-[15px] font-medium text-[#171717]">
          <span className="font-mono text-xs font-medium text-[#8C8C8A]">
            {item.number}
          </span>
          <span className="font-semibold text-[#171717]">{item.question}</span>
        </span>

        <span
          aria-hidden="true"
          className="shrink-0 text-[#171717] transition-transform duration-200"
        >
          {isOpen ? (
            <X className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Plus className="h-4 w-4" strokeWidth={2} />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pl-12 sm:px-6 sm:pb-6 sm:pl-[3.25rem]">
              <p className="text-xs sm:text-sm leading-relaxed text-[#666666]">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  const [openKey, setOpenKey] = useState<string | null>("04/");

  const toggle = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Centered Header matching reference */}
        <MotionReveal>
          <div className="mx-auto max-w-2xl text-center space-y-4">
            <h2
              id="faq-heading"
              className="font-heading text-[2.5rem] font-bold tracking-[-0.045em] text-[#171717] sm:text-[3.25rem] lg:text-[4.25rem] leading-[1.06]"
            >
              <span>{faqData.headingPrefix} </span>
              <span className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 inset-y-[0.04em] rotate-1 bg-[#70A0F5]"
                />
                <span className="relative z-10 px-2.5 text-[#171717]">
                  {faqData.headingHighlight}
                </span>
              </span>
            </h2>

            <p className="mx-auto max-w-sm text-xs sm:text-sm leading-relaxed text-[#666666]">
              {faqData.subtitle}
            </p>

            <div className="pt-1">
              {isExternalBookingConfigured() ? (
                <a
                  href={getBookingHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#2563EB] transition-colors"
                >
                  <span>{faqData.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={getBookingHref()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#2563EB] transition-colors"
                >
                  <span>{faqData.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </MotionReveal>

        {/* Two-Column FAQ Grid */}
        <MotionReveal delay={0.05}>
          <div className="mt-12 grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
            <div className="space-y-3.5">
              {faqData.leftColumn.map((item) => (
                <FaqCard
                  key={item.number}
                  item={item}
                  isOpen={openKey === item.number}
                  onToggle={() => toggle(item.number)}
                />
              ))}
            </div>

            <div className="space-y-3.5">
              {faqData.rightColumn.map((item) => (
                <FaqCard
                  key={item.number}
                  item={item}
                  isOpen={openKey === item.number}
                  onToggle={() => toggle(item.number)}
                />
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
