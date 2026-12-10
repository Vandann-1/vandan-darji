import type { Metadata } from "next";
import { Geist, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
    "full-stack developer",
    "Next.js developer for hire",
    "Django developer",
    "AI integration developer",
    "MVP development for startups",
    "e-commerce development",
    "freelance web developer India",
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
        alt: "Vandan Darji — Full-Stack Developer & Founder of V2 Labs Global",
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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: { "@id": `${siteConfig.siteUrl}/#person` },
    },
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.company.name,
      url: siteConfig.company.url,
      founder: { "@id": `${siteConfig.siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}/images/vandan-about-portrait.jpg`,
      jobTitle: "Full-Stack Developer & CEO/Founder",
      worksFor: { "@id": `${siteConfig.siteUrl}/#organization` },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: siteConfig.education.college,
      },
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "Django",
        "Django REST Framework",
        "PostgreSQL",
        "AI Integrations",
        "LangChain",
        "E-commerce Development",
        "MVP Development",
      ],
      sameAs: [
        siteConfig.company.url,
        ...siteConfig.socialLinks
          .filter(
            (s) =>
              (s.id === "linkedin" || s.id === "github" || s.id === "instagram") &&
              s.href.startsWith("http")
          )
          .map((s) => s.href),
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.siteUrl}/#service`,
      name: `${siteConfig.name} — Full-Stack & AI Development`,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
      telephone: siteConfig.phone.display,
      provider: { "@id": `${siteConfig.siteUrl}/#person` },
      areaServed: ["US", "GB", "CA", "AU", "AE", "EU"],
      serviceType: [
        "MVP Development for Startups",
        "Next.js Web Application Development",
        "Django Backend & API Engineering",
        "E-commerce Development",
        "AI Integration & LLM Workflows",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F4F4F2] text-[#171717] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
