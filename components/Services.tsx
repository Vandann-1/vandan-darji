import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  Workflow,
  ShoppingBag,
  Sparkles,
  Search,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { servicesData, type ServiceIconName } from "@/data/services";
import { MotionReveal } from "./MotionReveal";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  code: Code2,
  workflow: Workflow,
  "shopping-bag": ShoppingBag,
  sparkles: Sparkles,
  search: Search,
};

const previewMap: Record<
  string,
  { backImage?: string; frontAccent: string }
> = {
  "web-development": {
    backImage: "/images/project-haridra.jpg",
    frontAccent: "bg-[#70A0F5] text-[#171717]",
  },
  "business-systems-automation": {
    backImage: "/images/project-allure.jpg",
    frontAccent: "bg-[#DBEAFE] text-[#1D4ED8]",
  },
  "ecommerce-development": {
    backImage: "/images/project-watchera.jpg",
    frontAccent: "bg-[#70A0F5] text-[#171717]",
  },
  "ai-intelligent-applications": {
    backImage: "/images/project-ai.svg",
    frontAccent: "bg-[#2563EB] text-[#FFFFFF]",
  },
  "google-business-profile-seo": {
    backImage: "/images/project-seo.svg",
    frontAccent: "bg-[#70A0F5] text-[#171717]",
  },
};

interface ServicesProps {
  detailed?: boolean;
}

export function Services({ detailed = false }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-white/10 bg-[#0D0D0D] text-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          <div className="flex flex-col gap-5 pb-12 border-b border-white/12 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#70A0F5]">
                {servicesData.eyebrow}
              </p>
              <h2
                id="services-heading"
                className="font-heading text-4xl font-bold tracking-tight text-[#FFFFFF] sm:text-[2.75rem] lg:text-[3.5rem] leading-[1.08]"
              >
                Solutions I Can Help You{" "}
                <span className="bg-[#70A0F5] px-2.5 py-0.5 text-[#171717]">
                  Ship.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/65">
              {servicesData.intro}
            </p>
          </div>
        </MotionReveal>

        {/* Clean Dark Stacked Rows matching reference (no framework/language tag boxes) */}
        <div className="divide-y divide-white/12 border-b border-white/12">
          {servicesData.items.map((service, index) => {
            const Icon = iconMap[service.icon];
            const preview = previewMap[service.slug];
            const href = detailed
              ? `/contact?subject=${encodeURIComponent(service.title)}`
              : `/services#${service.slug}`;

            return (
              <MotionReveal key={service.slug} delay={index * 0.04}>
                <article id={service.slug}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between gap-6 py-8 sm:py-10 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors hover:bg-white/[0.025]"
                  >
                    {/* Left: Tilted Stacked Thumbnail + Title + Short Description */}
                    <div className="flex items-start gap-5 sm:gap-7 max-w-xl">
                      {/* Dual Tilted Miniature Preview */}
                      <div
                        aria-hidden="true"
                        className="relative mt-0.5 h-12 w-16 shrink-0"
                      >
                        <div className="absolute left-0 top-1 h-10 w-12 -rotate-6 overflow-hidden rounded-lg border border-white/15 bg-[#1F1F1F] shadow-sm">
                          {preview?.backImage && (
                            <Image
                              src={preview.backImage}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover opacity-85"
                            />
                          )}
                        </div>
                        <div
                          className={`absolute right-0 top-0 flex h-10 w-11 rotate-3 items-center justify-center rounded-lg border border-white/20 shadow-md transition-transform duration-300 group-hover:rotate-6 group-hover:-translate-y-0.5 ${
                            preview?.frontAccent ??
                            "bg-[#70A0F5] text-[#171717]"
                          }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#FFFFFF]">
                          {service.title}
                        </h3>

                        <p className="max-w-md text-xs sm:text-sm leading-relaxed text-white/55">
                          {service.shortDescription}
                        </p>

                        {detailed && (
                          <div className="pt-4 space-y-3 border-t border-white/10">
                            <p className="text-sm leading-relaxed text-white/85">
                              {service.extendedDescription}
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-white/65">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2"
                                >
                                  <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#70A0F5]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Subtle hover arrow on far right */}
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#70A0F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
