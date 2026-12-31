import type { Metadata } from "next";
import { Geist, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntroSplash } from "@/components/IntroSplash";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "freelance software developer",
    "freelancer Vandan Darji",
    "custom software developer",
    "business systems developer",
    "freelance Next.js developer",
    "Next.js Django developer",
    "custom SaaS CRM developer",
    "AI integration developer",
    "LangChain RAG developer",
    "startup MVP development",
    "Next.js e-commerce development",
    "Google Business Profile optimization",
    "technical and local SEO",
    "freelance software engineer Mumbai India",
    "Vandan Darji",
    "V2 Labs Global",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1376,
        height: 768,
        alt: "Vandan Darji — Freelance Software, Systems & SaaS Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localAddress = {
  "@type": "PostalAddress",
  addressLocality: siteConfig.location.city,
  addressRegion: siteConfig.location.region,
  addressCountry: siteConfig.location.country,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.name,
      alternateName: ["Vandan Darji — Freelance Software & Systems Developer", "Freelancer Vandan Darji"],
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": `${siteConfig.siteUrl}/#person` },
    },
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.company.name,
      url: siteConfig.company.url,
      email: siteConfig.email,
      address: localAddress,
      areaServed: ["IN", "US", "GB", "CA", "AU", "AE", "EU"],
      founder: { "@id": `${siteConfig.siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      name: siteConfig.name,
      alternateName: "Freelancer Vandan Darji",
      url: siteConfig.siteUrl,
      email: siteConfig.email,
      telephone: siteConfig.phone.display,
      image: `${siteConfig.siteUrl}/images/vandan-about-portrait.jpg`,
      jobTitle: "Freelance Software & Systems Developer",
      description: siteConfig.description,
      address: localAddress,
      worksFor: { "@id": `${siteConfig.siteUrl}/#organization` },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: siteConfig.education.college,
      },
      knowsAbout: [
        "Custom Software Development",
        "Business Systems Architecture",
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "Django",
        "Django REST Framework",
        "PostgreSQL",
        "AI Integrations",
        "LangChain",
        "Retrieval-Augmented Generation (RAG)",
        "E-commerce Development",
        "Startup MVP Development",
        "SaaS Architecture",
        "Technical SEO",
        "Google Business Profile Optimization",
        "Local SEO",
      ],
      sameAs: [
        siteConfig.company.url,
        ...siteConfig.socialLinks
          .filter(
            (s) =>
              (s.id === "upwork" ||
                s.id === "x" ||
                s.id === "linkedin" ||
                s.id === "github" ||
                s.id === "instagram") &&
              s.href.startsWith("http")
          )
          .map((s) => s.href),
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.siteUrl}/#service`,
      name: `${siteConfig.name} — Freelance Software, Systems & SaaS Development`,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
      email: siteConfig.email,
      telephone: siteConfig.phone.display,
      address: localAddress,
      provider: { "@id": `${siteConfig.siteUrl}/#person` },
      areaServed: ["IN", "US", "GB", "CA", "AU", "AE", "EU"],
      serviceType: [
        "Custom Software Development",
        "Business Systems & Internal Tools",
        "SaaS Platform Engineering",
        "MVP Development for Startups",
        "Next.js Web Application Development",
        "Django Backend & API Engineering",
        "E-commerce Development",
        "AI Integration & LLM Workflows",
        "Google Business Profile Optimization & SEO",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Freelance Software, Systems & AI Services",
        itemListElement: servicesData.items.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.title,
            description: item.shortDescription,
            url: `${siteConfig.siteUrl}/services#${item.slug}`,
          },
        })),
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { gaMeasurementId, gtmContainerId } = siteConfig.analytics;

  return (
    <html lang="en" className={`${geistSans.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F4F4F2] text-[#171717] antialiased">
        {gtmContainerId && (
          <Script id="gtm-loader" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmContainerId}');`}
          </Script>
        )}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-config" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}');`}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <IntroSplash />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
