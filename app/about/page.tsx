import type { Metadata } from "next";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { siteConfig } from "@/data/site";

const aboutTitle = "About — Full-Stack Developer & Founder";
const aboutDescription =
  "Meet Vandan Darji, freelance full-stack developer and founder of V2 Labs Global. Next.js, Django, and AI product engineering for global teams.";

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    url: `${siteConfig.siteUrl}/about`,
    title: `${aboutTitle} | ${siteConfig.name}`,
    description: aboutDescription,
    images: [{ url: siteConfig.ogImage, width: 1376, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${aboutTitle} | ${siteConfig.name}`,
    description: aboutDescription,
    images: [siteConfig.ogImage],
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#E4E4E2] bg-[#F4F4F2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
            BACKGROUND &amp; APPROACH
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
            Full-Stack Engineer.{" "}
            <span className="bg-[#DBEAFE] px-2 py-0.5">Founder.</span>{" "}
            Builder.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <About showFullLink={false} />
      <Experience />
      <Skills />
    </>
  );
}
