import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { IdeaToLaunch } from "@/components/IdeaToLaunch";
import {
  siteConfig,
  getBookingHref,
  isExternalBookingConfigured,
} from "@/data/site";

const contactTitle = "Hire & Contact";
const contactDescription =
  "Book a free 20-minute call or request a 24-hour project estimate for Next.js, Django, MVP, e-commerce, or AI development.";

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/contact`,
    title: `${contactTitle} | ${siteConfig.name}`,
    description: contactDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${contactTitle} | ${siteConfig.name}`,
    description: contactDescription,
    images: [siteConfig.ogImage],
  },
};

export default function ContactPage() {
  const bookingHref = getBookingHref();
  const externalBooking = isExternalBookingConfigured();

  return (
    <>
      <IdeaToLaunch asPageHero />

      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-[1340px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
                DIRECT CHANNELS &amp; AVAILABILITY
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#171717]">
                Full-Stack Developer · Founder of{" "}
                <a
                  href={siteConfig.company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-[#2563EB]"
                >
                  V2 Labs Global
                </a>{" "}
                (the studio I run) · {siteConfig.availability.replySla}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#666666]">
                Timezone overlap: {siteConfig.availability.timezoneOverlap} ·
                Written scope &amp; milestone billing · Payments via{" "}
                {siteConfig.availability.paymentMethods}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {externalBooking && (
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#171717] bg-[#70A0F5] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#DBEAFE]"
                >
                  <span>Book a free 20-min call</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={siteConfig.phone.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#70A0F5] hover:bg-[#DBEAFE]"
              >
                <span>{siteConfig.phone.display}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#70A0F5] hover:bg-[#DBEAFE]"
              >
                <span>V2 Labs Global</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {siteConfig.socialLinks
                .filter((s) => Boolean(s.href))
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={
                      social.id === "email" ? undefined : "noopener noreferrer"
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#70A0F5] hover:bg-[#DBEAFE]"
                  >
                    <span>
                      {social.label}
                      {social.displayValue.startsWith("@")
                        ? ` (${social.displayValue})`
                        : social.id === "email" || social.id === "whatsapp"
                          ? `: ${social.displayValue}`
                          : ""}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
