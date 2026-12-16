import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Zap } from "lucide-react";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { buttonStyles } from "@/components/buttonStyles";
import { BrandLogo } from "./BrandLogo";
import { MotionReveal } from "./MotionReveal";

export function SmarterWayBento() {
  const previewProjects = projectsData.items.slice(0, 3);
  const leftProject = previewProjects[1]; // WatchEra Hub
  const centerProject = previewProjects[0]; // Haridra Food Safety Assurance
  const rightProject = previewProjects[2]; // Allure Salon Mahim

  return (
    <section
      aria-labelledby="smarter-way-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          {/* Section Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="smarter-way-heading"
              className="font-heading text-[2.5rem] font-bold tracking-[-0.04em] text-[#171717] sm:text-[3.25rem] lg:text-[4rem] leading-[1.06]"
            >
              The{" "}
              <span className="relative inline-block px-2.5 py-0.5 bg-[#70A0F5] text-[#171717]">
                smarter
              </span>{" "}
              way
              <br />
              to build your website.
            </h2>

            <p className="max-w-xs text-sm sm:text-base leading-relaxed text-[#666666]">
              Ship fast, maintainable web, e-commerce, and AI products without
              agency bloat.
            </p>
          </div>
        </MotionReveal>

        {/* Bento Grid Row 1 */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Dark Process Pillars */}
          <MotionReveal className="lg:col-span-3">
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-2xl bg-[#191919] p-6 sm:p-7 text-[#FFFFFF]">
              <div>
                <div className="mb-6">
                  <BrandLogo
                    width={24}
                    height={20}
                    primaryColor="#FFFFFF"
                    secondaryColor="#8C8C8A"
                  />
                </div>

                <ul className="divide-y divide-white/10 text-sm">
                  {[
                    { num: "// 01", label: "Design" },
                    { num: "// 02", label: "Build" },
                    { num: "// 03", label: "Deploy" },
                    { num: "// 04", label: "Care" },
                  ].map((step) => (
                    <li
                      key={step.label}
                      className="flex items-center gap-3 py-2.5"
                    >
                      <span className="font-mono text-xs text-white/45">
                        {step.num}
                      </span>
                      <span className="font-medium text-white/90">
                        {step.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 space-y-2">
                <h3 className="font-heading text-lg font-bold leading-snug text-[#FFFFFF]">
                  Everything you need in one place
                </h3>
                <p className="text-xs leading-relaxed text-white/60">
                  Design, build, deploy, and maintain — directly with the
                  engineer-founder.
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Card 2: Shipped Work Browser Showcase */}
          <MotionReveal className="lg:col-span-6" delay={0.05}>
            <div className="flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#666666]">
                    {"// Shipped work"}
                  </span>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#171717] transition-colors"
                  >
                    <span>All case studies</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#171717]">
                  Live client builds &amp; blueprints
                </h3>
              </div>

              {/* 3 Browser Preview Frames */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
                {[
                  { item: leftProject, elevated: false },
                  { item: centerProject, elevated: true },
                  { item: rightProject, elevated: false },
                ].map(({ item, elevated }) => (
                  <Link
                    key={item.id}
                    href="/projects"
                    className={`group block overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#F4F4F2] transition-transform duration-300 hover:-translate-y-1 hover:border-[#70A0F5] ${
                      elevated ? "sm:-translate-y-3 shadow-md" : "shadow-sm"
                    }`}
                  >
                    {/* Browser Chrome Bar */}
                    <div className="flex items-center justify-between border-b border-[#E4E4E2] bg-[#FFFFFF] px-2.5 py-1.5">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4D4D8]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4D4D8]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4D4D8]" />
                      </div>
                      <span className="truncate text-[10px] font-medium text-[#666666]">
                        {item.domainLabel || item.title}
                      </span>
                    </div>

                    {/* Preview Screenshot */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F4F2]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 220px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Card 3: 3 Steps to Launch */}
          <MotionReveal className="lg:col-span-3" delay={0.1}>
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#666666]">
                    {"// Process"}
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#70A0F5]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#93C5FD]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DBEAFE]" />
                  </div>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-bold leading-tight tracking-tight text-[#171717]">
                  3 steps
                  <br />
                  to launch
                </h3>
              </div>

              <ul className="mt-8 space-y-3 border-t border-[#E4E4E2] pt-5">
                {[
                  { label: "Scope & design", step: "01" },
                  { label: "Build & test", step: "02" },
                  { label: "Launch & care", step: "03" },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="inline-flex items-center gap-2.5 font-medium text-[#171717]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono text-xs text-[#666666]">
                      {item.step}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>

        {/* Bento Grid Row 2 */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 4: Direct Value Comparison */}
          <MotionReveal className="lg:col-span-5" delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#666666]">
                    {"// Approach"}
                  </span>
                  <span className="rounded-md bg-[#DBEAFE] px-2.5 py-1 text-xs font-bold text-[#1D4ED8]">
                    Direct to founder
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#171717]">
                  Senior craft without
                  <br />
                  agency overhead
                </h3>

                <p className="mt-2.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#666666]">
                  Cut layers, not quality. Work directly with the
                  engineer-founder architecting and shipping your product.
                </p>
              </div>

              <div className="mt-7 space-y-3">
                <div className="flex items-center gap-4">
                  <span className="w-24 shrink-0 text-xs font-medium text-[#666666]">
                    Typical Agency
                  </span>
                  <div className="flex-1 rounded-md bg-[#F4F4F2] px-3 py-2 text-center text-xs font-medium text-[#666666]">
                    Multiple layers &amp; slow handoffs
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="w-24 shrink-0 text-xs font-semibold text-[#171717]">
                    With Me / V2 Labs
                  </span>
                  <div className="w-fit rounded-md bg-[#70A0F5] px-4 py-2 text-xs font-semibold text-[#171717]">
                    Direct founder-to-founder delivery
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Card 5: 24h Response Support */}
          <MotionReveal className="lg:col-span-3" delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FFFFFF] p-6 sm:p-7">
              <span className="font-mono text-xs text-[#666666]">
                {"// Support"}
              </span>

              <div className="my-6">
                <p className="font-heading text-5xl sm:text-6xl font-bold tracking-tight text-[#171717]">
                  24<span className="text-[#70A0F5]">h</span>
                </p>
              </div>

              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#666666]">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#70A0F5]"
                  aria-hidden="true"
                />
                <span>
                  Direct reply within one business day across{" "}
                  {siteConfig.availability.timezoneOverlap}.
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Card 6: Blue Highlight CTA Card */}
          <MotionReveal className="lg:col-span-4" delay={0.15}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#70A0F5] p-6 sm:p-7 text-[#171717]">
              {/* Subtle Corner Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 select-none opacity-25"
              >
                <BrandLogo
                  width={126}
                  height={108}
                  primaryColor="#FFFFFF"
                  secondaryColor="#DBEAFE"
                />
              </div>

              <div className="relative z-10 space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-bold leading-snug tracking-tight text-[#171717]">
                  Focus on your growth.
                  <br />
                  I&apos;ll ship the product.
                </h3>

                <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#171717]/85">
                  {[
                    "Next.js, Django & AI engineering",
                    "Fixed-scope milestone delivery",
                    "100% code & IP ownership",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#171717]/75"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-7">
                <Link
                  href="/contact"
                  className={`${buttonStyles.secondary} w-full border-0`}
                >
                  <Zap className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>Get a project estimate within 24 hours</span>
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
