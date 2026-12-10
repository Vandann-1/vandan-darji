"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  siteConfig,
  getBookingHref,
  isExternalBookingConfigured,
} from "@/data/site";

export function Hero() {
  const bookingHref = getBookingHref();
  const externalBooking = isExternalBookingConfigured();
  return (
    <section
      aria-label="Introduction"
      className="relative min-h-[calc(100vh-5.5rem)] w-full overflow-hidden border-b border-[#E4E4E2] bg-[#F4F4F2] text-[#171717]"
    >
      {/* Subtle Paper Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#171717 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Bottom-Right Sculptural Rock Visual */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 75% at 85% 90%, black 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 75% at 85% 90%, black 45%, transparent 100%)",
        }}
      >
        <Image
          src="/images/hero-rock.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right-bottom grayscale contrast-105 mix-blend-multiply opacity-90 select-none"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5.5rem)] w-full max-w-[1440px] items-center px-6 pb-16 pt-10 md:px-[4.5%]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[1250px]"
        >
          {/* Eyebrow */}
          <p className="mb-5 text-xl font-medium tracking-tight text-[#171717] md:text-[28px]">
            Hello, I&apos;m{" "}
            <span className="text-[#8C8C8A]">{siteConfig.name}</span>
          </p>

          {/* Main Editorial Heading */}
          <h1 className="max-w-[1200px] font-heading text-[clamp(42px,5.9vw,108px)] font-bold leading-[1.01] tracking-[-0.06em] text-[#171717]">
            <span>Shipping </span>

            {/* Inline Blue Electric Bolt Icon */}
            <svg
              viewBox="0 0 36 44"
              fill="none"
              aria-hidden="true"
              className="mx-1 inline-block h-[0.68em] w-[0.58em] -translate-y-[0.06em] align-middle"
            >
              <defs>
                <linearGradient
                  id="hero-bolt-blue"
                  x1="4"
                  y1="2"
                  x2="32"
                  y2="42"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="50%" stopColor="#70A0F5" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <path
                d="M20.5 2L4 24.5H17L14.5 42L32 18.5H19L20.5 2Z"
                fill="url(#hero-bolt-blue)"
              />
            </svg>

            <span className="relative inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 inset-y-[0.04em] -rotate-1 bg-[#70A0F5]"
              />
              <span className="relative z-10 px-2">scalable</span>
            </span>

            <br />

            <span className="inline-flex flex-wrap items-center gap-x-3">
              {/* Inline Blue-Spectrum Pinwheel Mark */}
              <svg
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                className="inline-block h-[0.7em] w-[0.7em] shrink-0"
              >
                <path d="M24 24L18 6H30L24 24Z" fill="#70A0F5" />
                <path d="M24 24L39 11L44 21L24 24Z" fill="#93C5FD" />
                <path d="M24 24L44 27L39 37L24 24Z" fill="#3B82F6" />
                <path d="M24 24L30 42H18L24 24Z" fill="#1D4ED8" />
                <path d="M24 24L9 37L4 27L24 24Z" fill="#60A5FA" />
                <path d="M24 24L4 21L9 11L24 24Z" fill="#38BDF8" />
              </svg>
              <span>MVPs, stores &amp; AI apps.</span>
            </span>
          </h1>

          {/* Description + Identity Pill */}
          <div className="mt-10 flex flex-wrap items-center gap-8 md:mt-12 md:gap-12">
            <p className="max-w-[440px] text-base leading-[1.65] text-[#666666] md:text-[19px]">
              Full-stack developer (Next.js, Django, AI integrations) helping
              founders and businesses ship MVPs, e-commerce and AI-powered
              products fast.
            </p>

            {/* Founder & Venture Pill */}
            <div className="flex items-center gap-4">
              <div className="flex items-center -space-x-2 rounded-full bg-[#FFFFFF] p-1.5 shadow-sm border border-[#E4E4E2]">
                <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-[#FFFFFF] bg-[#FFFFFF]">
                  <Image
                    src="/images/vandan-portrait.jpg"
                    alt="Portrait of Vandan Darji, full-stack developer and founder of V2 Labs Global"
                    fill
                    priority
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
                {["V2", "AI", "JS"].map((badge, i) => (
                  <div
                    key={badge}
                    aria-hidden="true"
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFFFFF] text-xs font-bold ${
                      i === 0
                        ? "bg-[#70A0F5] text-[#171717]"
                        : i === 1
                          ? "bg-[#DBEAFE] text-[#1D4ED8]"
                          : "bg-[#EFF6FF] text-[#2563EB]"
                    }`}
                  >
                    {badge}
                  </div>
                ))}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#171717]">
                  <span>Full-Stack Engineer · Founder</span>
                  <span className="rounded bg-[#DBEAFE] px-2 py-0.5 text-xs font-bold text-[#1D4ED8]">
                    V2 Labs Global
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#666666]">
                  {siteConfig.tagline} · Direct delivery
                </p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col gap-3 sm:mt-16 sm:flex-row sm:flex-wrap sm:gap-4 md:mt-24">
            {externalBooking ? (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[58px] sm:h-[70px] w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#191919] px-7 text-base font-semibold text-[#FFFFFF] whitespace-nowrap transition duration-300 hover:-translate-y-1 hover:bg-black"
              >
                <svg
                  width="20"
                  height="18"
                  viewBox="0 0 28 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M2 4L10 20L15 10L12 4H2Z" fill="#70A0F5" />
                  <path d="M13 4L18 14L26 4H13Z" fill="#93C5FD" />
                </svg>
                <span>Book a free 20-min call</span>
              </a>
            ) : (
              <Link
                href={bookingHref}
                className="flex h-[58px] sm:h-[70px] w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#191919] px-7 text-base font-semibold text-[#FFFFFF] whitespace-nowrap transition duration-300 hover:-translate-y-1 hover:bg-black"
              >
                <svg
                  width="20"
                  height="18"
                  viewBox="0 0 28 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M2 4L10 20L15 10L12 4H2Z" fill="#70A0F5" />
                  <path d="M13 4L18 14L26 4H13Z" fill="#93C5FD" />
                </svg>
                <span>Book a free 20-min call</span>
              </Link>
            )}

            <Link
              href="/projects"
              className="flex h-[58px] sm:h-[70px] w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#FFFFFF] px-7 text-base font-semibold text-[#171717] whitespace-nowrap shadow-sm border border-[#E4E4E2] transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span>View Case Studies</span>
              <span
                aria-hidden="true"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-xs font-bold text-[#2563EB]"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
