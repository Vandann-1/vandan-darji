import Image from "next/image";
import { Instagram } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "./MotionReveal";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E4E4E2] bg-[#F4F4F2]"
    >
      <div className="mx-auto max-w-[1340px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <MotionReveal>
          {/* Main Founder Editorial Split */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Left Portrait */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none overflow-hidden bg-[#F4F4F2]">
                <Image
                  src="/images/vandan-about-portrait.jpg"
                  alt="Vandan Darji — Full-stack developer and founder of V2 Labs Global"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Right Quote & Attribution */}
            <div className="lg:col-span-7 space-y-7">
              {/* Tilted Twin Quotation Mark in Primary Blue */}
              <svg
                width="42"
                height="28"
                viewBox="0 0 42 28"
                fill="none"
                aria-hidden="true"
                className="text-[#70A0F5]"
              >
                <path d="M5 0H17L12 28H0L5 0Z" fill="currentColor" />
                <path d="M25 0H37L32 28H20L25 0Z" fill="currentColor" />
              </svg>

              <h2
                id="about-heading"
                className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#171717] sm:text-3xl lg:text-[2.35rem] leading-[1.22]"
              >
                I&apos;m a full-stack developer and founder of V2 Labs Global,
                the studio I run for larger projects. I build websites,
                e-commerce, SaaS products, mobile apps, and AI-powered software.
              </h2>

              <p className="max-w-2xl text-sm sm:text-base leading-[1.7] text-[#666666]">
                I help founders, startups, and small businesses abroad who need
                a reliable engineer instead of a large agency. You work directly
                with me on clear milestones, frequent demos, and a real reply
                within one business day — backed by [ADD NUMBER] projects
                delivered across e-commerce, food safety, and salon/booking
                platforms. Book a free 20-min call or request an estimate within
                24 hours.
              </p>

              {/* Thin Divider + Attribution */}
              <div className="border-t border-[#E4E4E2] pt-6 space-y-3">
                <div>
                  <p className="font-heading text-lg font-bold text-[#171717]">
                    {siteConfig.name}
                  </p>
                  <p className="text-sm text-[#666666]">
                    Full-Stack Developer &amp; Founder,{" "}
                    <a
                      href={siteConfig.company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#171717] hover:text-[#2563EB] transition-colors"
                    >
                      V2 Labs Global
                    </a>
                  </p>
                </div>

                <div>
                  <a
                    href={siteConfig.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] border border-[#E4E4E2] px-3.5 py-1.5 text-xs shadow-sm transition-colors hover:border-[#70A0F5]"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#70A0F5] text-[#FFFFFF]">
                      <Instagram className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="font-semibold text-[#171717]">
                      @{siteConfig.instagram.handle}
                    </span>
                    <span className="text-[#666666]">
                      · Engineer &amp; Founder
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
