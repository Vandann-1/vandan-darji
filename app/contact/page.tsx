import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { IdeaToLaunch } from "@/components/IdeaToLaunch";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Vandan Darji & V2 Labs Global — from idea to launch in weeks, not months.",
};

export default function ContactPage() {
  return (
    <>
      <IdeaToLaunch />

      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-[1340px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#666666]">
                DIRECT CHANNELS
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#171717]">
                Freelancer · CEO &amp; Founder at{" "}
                <a
                  href={siteConfig.company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-[#2563EB]"
                >
                  V2 Labs Global
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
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
                      {social.label}{" "}
                      {social.displayValue.startsWith("@")
                        ? `(${social.displayValue})`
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
