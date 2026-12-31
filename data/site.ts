export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: "upwork" | "x" | "linkedin" | "github" | "whatsapp" | "instagram" | "email";
  label: string;
  /**
   * Set your live profile URL (or mailto:you@domain.com for email).
   * Leave empty while unconfigured so the site never links to a broken or invented URL.
   */
  href: string;
  displayValue: string;
}

export type FindMePlatformId = "upwork" | "x" | "linkedin" | "instagram";

export interface FindMePlatform {
  id: FindMePlatformId;
  label: string;
  handle: string;
  description: string;
  href: string;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vandandarji.online";
const primaryEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@vandandarji.online";
const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";
const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || "";
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_ID || "";
const gtmContainerId = process.env.NEXT_PUBLIC_GTM_ID || "";

export function getContactEmailHref(): string {
  return `mailto:${primaryEmail}`;
}

export function getBookingHref(): string {
  return bookingUrl.startsWith("http") ? bookingUrl : "/contact";
}

export function isExternalBookingConfigured(): boolean {
  return bookingUrl.startsWith("http");
}

export const siteConfig = {
  name: "Vandan Darji",
  wordmark: "VANDAN DARJI",
  title: "Vandan Darji | Freelance Software, Systems & SaaS Developer",
  description:
    "Freelance developer Vandan Darji building custom software, business systems, SaaS products, websites, e-commerce & AI solutions for startups and teams.",
  tagline: "Software · Systems · SaaS · AI",
  brandHeadline: "Ship custom software and business systems without agency overhead.",
  footerTagline: "Freelance software, business systems, and SaaS engineering.",
  footerSignOff: "Engineered by Vandan Darji.",
  siteUrl: rawSiteUrl.replace(/\/$/, ""),
  ogImage: "/images/trusted-founders-bg.jpg",
  email: primaryEmail,
  bookingUrl,
  analytics: {
    gaMeasurementId,
    gtmContainerId,
  },
  location: {
    city: "Mira Bhayandar",
    region: "Mumbai, Maharashtra",
    country: "IN",
    display: "Mumbai, India · Working Worldwide",
  },
  availability: {
    timezoneOverlap: "US, UK/EU & IST business hours",
    paymentMethods: "international bank transfer, cards, and milestone invoicing",
    replySla: "Within 1 business day",
  },
  company: {
    name: "V2 Labs Global",
    roleHero: "Freelance Software & Systems Developer · Founder of V2 Labs Global",
    roleAbout:
      "Freelance software & systems developer and founder of V2 Labs Global, the studio I run for larger projects.",
    roleLeadership: "Founder & Lead Software Engineer",
    url: "https://v2labsglobal.com",
  },
  instagram: {
    handle: "vandandarjii04",
    url: "https://www.instagram.com/vandandarjii04",
  },
  phone: {
    display: "+91 9022641867",
    href: "tel:+919022641867",
  },
  education: {
    degree: "BSc Information Technology",
    college: "KES Shroff College",
    focus: "Full-stack software, SaaS architecture, and applied AI systems",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  findMePlatforms: [
    {
      id: "upwork",
      label: "Upwork",
      handle: "Verified Freelancer",
      description: "Hire directly for fixed-scope or milestone builds.",
      href: "https://www.upwork.com/freelancers/~019edce7856e2a47b9?mp_source=share",
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "@Vandann13",
      description: "Build notes, product launches, and AI engineering.",
      href: "https://x.com/Vandann13",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Vandan Darji",
      description: "Work history, studio updates, and founder network.",
      href: "https://www.linkedin.com/in/vandan-darji-130496m/",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@vandandarjii04",
      description: "Behind-the-scenes founder life and project drops.",
      href: "https://www.instagram.com/vandandarjii04",
    },
  ] satisfies FindMePlatform[],
  /**
   * Configurable social & contact details.
   * Empty `href` entries are omitted automatically from rendered link lists.
   */
  socialLinks: [
    {
      id: "upwork",
      label: "Upwork",
      href: "https://www.upwork.com/freelancers/~019edce7856e2a47b9?mp_source=share",
      displayValue: "Upwork Profile",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/Vandann13",
      displayValue: "@Vandann13",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vandan-darji-130496m/",
      displayValue: "vandan-darji-130496m",
    },
    {
      id: "github",
      label: "GitHub",
      href: githubUrl,
      displayValue: githubUrl ? "GitHub" : "Available on request",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/919022641867",
      displayValue: "+91 9022641867",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/vandandarjii04",
      displayValue: "@vandandarjii04",
    },
    {
      id: "email",
      label: "Email",
      href: getContactEmailHref(),
      displayValue: primaryEmail,
    },
  ] satisfies SocialLink[],
};
