import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { About } from "@/components/About";
import { SmarterWayBento } from "@/components/SmarterWayBento";
import { Services } from "@/components/Services";
import { TrustedFounders } from "@/components/TrustedFounders";
import { Experience } from "@/components/Experience";
import { MaintenancePlans } from "@/components/MaintenancePlans";
import { FaqSection } from "@/components/FaqSection";
import { IdeaToLaunch } from "@/components/IdeaToLaunch";
import { FindMeOn } from "@/components/FindMeOn";
import { faqData } from "@/data/faq";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...faqData.leftColumn, ...faqData.rightColumn].map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <Hero />
      <Clients />
      <About />
      <SmarterWayBento />
      <Services />
      <TrustedFounders />
      <Experience />
      <MaintenancePlans />
      <FaqSection />
      <IdeaToLaunch />
      <FindMeOn />
    </>
  );
}
