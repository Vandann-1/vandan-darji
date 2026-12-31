import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig, getContactEmailHref } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { PlatformIcon } from "./SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#080808] text-[#FFFFFF]">
      {/* Subtle monochrome lighting sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_75%_25%,rgba(255,255,255,0.06),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Architectural Rounded Grid Container matching reference */}
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.02] backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Brand Cell */}
            <div className="flex items-center justify-center border-b border-white/15 px-8 py-10 lg:col-span-3 lg:border-b-0 lg:border-r">
              <Link
                href="/"
                className="inline-flex items-center gap-3 group"
              >
                <BrandLogo
                  width={26}
                  height={22}
                  primaryColor="#FFFFFF"
                  secondaryColor="#70A0F5"
                  className="shrink-0 transition-transform duration-200 group-hover:scale-105"
                />
                <span className="font-heading text-xl font-bold tracking-tight text-[#FFFFFF]">
                  {siteConfig.name}
                </span>
              </Link>
            </div>

            {/* Middle Navigation & Social Cell */}
            <div className="flex flex-col border-b border-white/15 lg:col-span-6 lg:border-b-0 lg:border-r">
              {/* Top Nav Row */}
              <nav
                aria-label="Footer Navigation"
                className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-b border-white/15 px-6 py-6 text-sm text-white/75"
              >
                <Link
                  href="/"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Services
                </Link>
                <Link
                  href="/projects"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Work
                </Link>
                <Link
                  href="/blogs"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Blogs
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Contact
                </Link>
              </nav>

              {/* Bottom Social & Contact Row */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 px-6 py-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                <div className="flex items-center gap-2">
                  {siteConfig.findMePlatforms.map((platform) => (
                    <a
                      key={platform.id}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${platform.label} (${platform.handle})`}
                      title={platform.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-[#70A0F5] hover:text-[#70A0F5]"
                    >
                      <PlatformIcon id={platform.id} className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>

                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>

                <a
                  href={siteConfig.phone.href}
                  className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#70A0F5] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#70A0F5]" aria-hidden="true" />
                  <span>{siteConfig.phone.display}</span>
                </a>

                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>

                <Link
                  href="/contact"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Contact
                </Link>

                <a
                  href={siteConfig.company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  V2 Labs Global
                </a>

                <Link
                  href="/review"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Reviews
                </Link>
              </div>
            </div>

            {/* Right Email & Copyright Cell */}
            <div className="flex flex-col lg:col-span-3">
              {/* Top Email Row */}
              <div className="flex items-center justify-center border-b border-white/15 px-6 py-6">
                <a
                  href={getContactEmailHref()}
                  aria-label={`Email ${siteConfig.name}`}
                  className="text-sm font-medium text-[#FFFFFF] hover:text-[#70A0F5] transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </div>

              {/* Bottom Copyright Row */}
              <div className="flex items-center justify-center px-6 py-5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/50">
                <span>
                  &copy; {currentYear} {siteConfig.wordmark}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
