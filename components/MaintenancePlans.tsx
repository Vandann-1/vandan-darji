"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Laptop } from "lucide-react";
import { maintenanceData, type MaintenancePlan } from "@/data/maintenance";
import { projectsData } from "@/data/projects";
import { getBookingHref, isExternalBookingConfigured } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { MotionReveal } from "./MotionReveal";
import { StartProjectModal } from "./StartProjectModal";

function PlanTopVisual({ plan }: { plan: MaintenancePlan }) {
  if (plan.iconType === "showcase") {
    const previews = projectsData.items.slice(0, 3);
    return (
      <div
        className="flex h-11 items-center -space-x-2.5"
        aria-hidden="true"
      >
        {previews.map((project, idx) => (
          <div
            key={project.id}
            className={`relative h-10 w-14 overflow-hidden rounded-lg border border-[#E4E4E2] bg-[#FFFFFF] shadow-sm ${
              idx === 0
                ? "-rotate-6"
                : idx === 1
                  ? "z-10 scale-105"
                  : "rotate-6"
            }`}
          >
            <Image
              src={project.image}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] text-[#171717] shadow-xs">
      {plan.iconType === "monitor" ? (
        <Laptop className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <BrandLogo width={22} height={19} />
      )}
    </div>
  );
}

export function MaintenancePlans() {
  const [selectedPlanNote, setSelectedPlanNote] = useState<string | null>(null);
  const bookingHref = getBookingHref();
  const externalBooking = isExternalBookingConfigured();

  const openPlanModal = (plan: MaintenancePlan) => {
    setSelectedPlanNote(
      `Interested in the ${plan.name} Maintenance & Support Plan (from ${plan.startingPrice}/mo).`
    );
  };

  return (
    <section
      id="maintenance"
      aria-labelledby="maintenance-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Centered Header */}
        <MotionReveal>
          <div className="mx-auto max-w-2xl text-center space-y-4">
            {/* Laurel Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#666666]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#A3A3A0]"
              >
                <path
                  d="M15 20C10 18 7 13 8 6C11 8 13 11 13 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 19C8 17 5 14 5 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span>{maintenanceData.eyebrow}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#A3A3A0] -scale-x-100"
              >
                <path
                  d="M15 20C10 18 7 13 8 6C11 8 13 11 13 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 19C8 17 5 14 5 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h2
              id="maintenance-heading"
              className="font-heading text-[2.5rem] font-bold tracking-[-0.045em] text-[#171717] sm:text-[3.25rem] lg:text-[4.25rem] leading-[1.06]"
            >
              <span className="relative inline-block mr-2">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 inset-y-[0.04em] -rotate-1 bg-[#70A0F5]"
                />
                <span className="relative z-10 px-2.5 text-[#171717]">
                  {maintenanceData.headingHighlight}
                </span>
              </span>
              <span>{maintenanceData.headingSuffix}</span>
            </h2>

            <p className="mx-auto max-w-md text-xs sm:text-sm leading-relaxed text-[#666666]">
              {maintenanceData.subtitle}
            </p>
          </div>
        </MotionReveal>

        {/* Three Pricing Plan Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {maintenanceData.plans.map((plan, index) => (
            <MotionReveal key={plan.id} delay={index * 0.05}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl bg-[#FFFFFF] p-6 sm:p-7 ${
                  plan.recommended
                    ? "border border-[#70A0F5] ring-1 ring-[#70A0F5]/30 shadow-md"
                    : "border border-[#E4E4E2]"
                }`}
              >
                <div>
                  <PlanTopVisual plan={plan} />

                  {/* Plan Title + Optional Recommended Badge */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-[#171717]">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-md bg-[#70A0F5] px-2 py-0.5 text-[11px] font-semibold text-[#171717]">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-xs sm:text-sm text-[#666666]">
                    {plan.tagline}
                  </p>
                  <p className="mt-2.5 min-h-[2.5rem] text-xs leading-relaxed text-[#666666]">
                    <span className="font-semibold text-[#171717]">
                      Best for:{" "}
                    </span>
                    {plan.bestFor}
                  </p>

                  {/* Starting Price */}
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-xs text-[#666666]">from</span>
                    <span className="font-heading text-3xl font-bold tracking-tight text-[#171717]">
                      {plan.startingPrice}
                    </span>
                    <span className="text-xs text-[#666666]">/mo</span>
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={() => openPlanModal(plan)}
                    className={`mt-5 flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                      plan.recommended
                        ? "bg-[#171717] text-[#FFFFFF] hover:bg-[#262626]"
                        : "bg-[#F4F4F2] text-[#171717] hover:bg-[#E4E4E2]/80"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        plan.recommended
                          ? "bg-[#FFFFFF]"
                          : "bg-[#171717]"
                      }`}
                    >
                      <BrandLogo
                        width={12}
                        height={10}
                        primaryColor={plan.recommended ? "#171717" : "#FFFFFF"}
                        secondaryColor={plan.recommended ? "#666666" : "#8C8C8A"}
                      />
                    </span>
                  </button>

                  {/* Monthly Pricing Breakdown */}
                  <div className="mt-6">
                    <p className="text-xs font-semibold text-[#171717]">
                      Monthly pricing
                    </p>
                    <div className="mt-2.5 divide-y divide-[#E4E4E2] rounded-xl border border-[#E4E4E2]/70 bg-[#F4F4F2]/75 px-3.5">
                      {plan.pricing.map((tier) => (
                        <div
                          key={tier.label}
                          className="flex items-center justify-between gap-3 py-2.5 text-xs"
                        >
                          <span className="text-[#666666]">{tier.label}</span>
                          <span className="shrink-0 font-semibold text-[#171717]">
                            {tier.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Included Features */}
                  <div className="mt-6">
                    <p className="text-xs font-semibold text-[#171717]">
                      {plan.includedHeading}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#666666]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              plan.includedAccent === "blue"
                                ? "bg-[#70A0F5] text-[#171717]"
                                : "bg-[#E4E4E2] text-[#666666]"
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.75} />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom SLA / Hours Badges */}
                <div className="mt-7 flex flex-wrap gap-2 pt-4">
                  {plan.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md bg-[#F4F4F2] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-[#171717]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>

        {/* Bottom Footnote */}
        <MotionReveal delay={0.12}>
          <div className="mt-10 text-center space-y-2">
            <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#666666]">
              {maintenanceData.footnote}
            </p>
            <p className="text-xs text-[#666666]">
              {maintenanceData.customCtaPrefix}{" "}
              {externalBooking ? (
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB] transition-colors"
                >
                  {maintenanceData.customCtaLabel} &rarr;
                </a>
              ) : (
                <Link
                  href={bookingHref}
                  className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#2563EB] transition-colors"
                >
                  {maintenanceData.customCtaLabel} &rarr;
                </Link>
              )}
            </p>
          </div>
        </MotionReveal>
      </div>

      <StartProjectModal
        open={selectedPlanNote !== null}
        onClose={() => setSelectedPlanNote(null)}
        initialNote={selectedPlanNote ?? undefined}
      />
    </section>
  );
}
