"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Phone, Plus, X } from "lucide-react";
import {
  siteConfig,
  getBookingHref,
  getContactEmailHref,
  isExternalBookingConfigured,
} from "@/data/site";
import { buttonStyles } from "@/components/buttonStyles";
import { BrandLogo } from "@/components/BrandLogo";

const OVERLAY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

const MARQUEE_REPEATS = [0, 1, 2, 3];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top Announcement Marquee Above Navbar */}
      <a
        href={siteConfig.phone.href}
        aria-label={`Launch Custom AI Agents in 45 Days — Connect on ${siteConfig.phone.display}`}
        className="group relative z-40 block w-full overflow-hidden border-b border-[#171717]/10 bg-[#70A0F5] text-[#171717] transition-colors hover:bg-[#5A8DEE]"
      >
        <div className="relative flex h-9 items-center">
          <div className="flex w-max items-center gap-10 pr-10 animate-marquee-promo will-change-transform group-hover:[animation-play-state:paused]">
            {[...MARQUEE_REPEATS, ...MARQUEE_REPEATS].map((item, idx) => (
              <span
                key={`top-marquee-${item}-${idx}`}
                aria-hidden={idx >= MARQUEE_REPEATS.length}
                className="inline-flex shrink-0 items-center gap-2.5 text-xs sm:text-[13px] font-medium tracking-tight"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] animate-pulse"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/80">
                  45-Day AI Sprint
                </span>
                <span className="text-[#171717]/40" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#171717]">
                  Build &amp; Launch Custom AI Agents for Your Business in 45 Days
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#171717] transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFFFF]/85 px-2.5 py-0.5 text-[11px] font-bold text-[#171717]">
                  <Phone className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                  <span>{siteConfig.phone.display}</span>
                </span>
              </span>
            ))}
          </div>

          {/* Right Pinned Connect Arrow Pill */}
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 flex items-center bg-gradient-to-l from-[#70A0F5] via-[#70A0F5] to-transparent pl-8 pr-3 sm:pr-6 transition-colors group-hover:from-[#5A8DEE] group-hover:via-[#5A8DEE]">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFFFF] px-3 py-1 text-[11px] font-bold text-[#171717] shadow-sm">
              <span className="hidden sm:inline">Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" strokeWidth={2.4} aria-hidden="true" />
            </span>
          </div>
        </div>
      </a>

      <header className="relative z-40 w-full bg-[#F4F4F2]">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
          {/* Left Brand Mark */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <span
              id="navbar-brand-lockup"
              className="inline-flex items-center gap-2.5 sm:gap-3"
            >
              <BrandLogo
                width={28}
                height={24}
                className="shrink-0 transition-transform duration-200 group-hover:scale-105"
              />

              <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#171717]">
                {siteConfig.name}
              </span>
            </span>

            <span className="hidden sm:inline mx-0.5 text-[#9CA3AF]">×</span>

            <span className="hidden sm:inline text-xs sm:text-sm font-medium text-[#666666]">
              Developer &amp; Founder
            </span>
          </Link>

          {/* Right Navigation Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              {isExternalBookingConfigured() ? (
                <a
                  href={getBookingHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles.primary}
                >
                  <BrandLogo
                    width={18}
                    height={16}
                    primaryColor="#171717"
                    secondaryColor="#FFFFFF"
                    className="shrink-0"
                  />
                  <span>Book a 20-min call</span>
                </a>
              ) : (
                <Link
                  href={getBookingHref()}
                  className={buttonStyles.primary}
                >
                  <BrandLogo
                    width={18}
                    height={16}
                    primaryColor="#171717"
                    secondaryColor="#FFFFFF"
                    className="shrink-0"
                  />
                  <span>Book a 20-min call</span>
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-navigation-overlay"
              aria-label="Open navigation menu"
              className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#171717] shadow-sm border border-[#E4E4E2] transition hover:bg-[#F4F4F2]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M7 12h10M10 17h4" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F4F4F2] px-6 py-6 md:px-12 md:py-8"
          >
            {/* Overlay Top Bar */}
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2.5 group"
              >
                <BrandLogo width={26} height={22} className="shrink-0" />
                <span className="font-heading text-lg font-bold tracking-tight text-[#171717]">
                  {siteConfig.name}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#171717] transition-colors hover:bg-[#F4F4F2]"
              >
                <X className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            {/* Center Massive Stacked Links */}
            <nav
              aria-label="Primary Navigation"
              className="flex flex-col items-center justify-center gap-1 sm:gap-2"
            >
              {OVERLAY_LINKS.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block font-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.045em] leading-[1.08] transition-colors ${
                        active
                          ? "text-[#70A0F5]"
                          : "text-[#171717] hover:text-[#70A0F5]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Utility Row */}
            <div className="flex flex-col gap-4 border-t border-[#E4E4E2]/80 pt-5 text-xs text-[#666666] sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1.5">
                <a
                  href={siteConfig.phone.href}
                  className="block font-medium text-[#666666] hover:text-[#171717] transition-colors"
                >
                  {siteConfig.phone.display}
                </a>
                <a
                  href={getContactEmailHref()}
                  className="inline-flex items-center gap-2 font-medium text-[#171717] hover:text-[#2563EB] transition-colors"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#171717]/30 text-[#171717]">
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="underline underline-offset-4">
                    {siteConfig.email}
                  </span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#666666]">
                <a
                  href={siteConfig.company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#171717] transition-colors"
                >
                  V2 Labs Global
                </a>
                {siteConfig.findMePlatforms.map((platform) => (
                  <a
                    key={platform.id}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#171717] transition-colors"
                  >
                    {platform.id === "x" ? "X" : platform.label}
                  </a>
                ))}
                <Link
                  href="/review"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-[#171717] transition-colors"
                >
                  Reviews
                </Link>
              </div>

              <p className="text-xs font-medium text-[#666666]">
                &copy; {currentYear} {siteConfig.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
