export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: "linkedin" | "github" | "whatsapp" | "instagram" | "email";
  label: string;
  /**
   * Set your live profile URL (or mailto:you@domain.com for email).
   * Leave empty while unconfigured so the site never links to a broken or invented URL.
   */
  href: string;
  displayValue: string;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vandandarji.online";
const primaryEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@vandandarji.online";
const bookingUrl =
  process.env.NEXT_PUBLIC_BOOKING_URL || "[ADD CALENDLY/CAL.COM URL]";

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
  title: "Vandan Darji | Next.js, Django & AI Full-Stack Developer",
  description:
    "Full-stack developer (Next.js, Django, AI integrations) helping founders and businesses ship MVPs, e-commerce and AI-powered products fast.",
  tagline: "Next.js · Django · AI Integrations",
  brandHeadline: "Ship production software without agency overhead.",
  footerTagline: "Full-stack engineering for founders and growing teams.",
  footerSignOff: "Engineered by Vandan Darji.",
  siteUrl: rawSiteUrl.replace(/\/$/, ""),
  ogImage: "/images/trusted-founders-bg.jpg",
  email: primaryEmail,
  bookingUrl,
  availability: {
    timezoneOverlap: "[ADD TIMEZONE OVERLAP]",
    paymentMethods: "[ADD: Wise / PayPal / Stripe]",
    replySla: "Within 1 business day",
  },
  company: {
    name: "V2 Labs Global",
    roleHero: "Full-Stack Developer & Founder of V2 Labs Global",
    roleAbout:
      "Full-stack developer and founder of V2 Labs Global, the studio I run for larger projects.",
    roleLeadership: "Founder & Lead Engineer",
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
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  /**
   * Configurable social & contact details.
   * Replace empty `href` strings with verified profile URLs.
   */
  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vandan-darji-130496m/",
      displayValue: "vandan-darji-130496m",
    },
    {
      id: "github",
      label: "GitHub",
      href: "",
      displayValue: "[ADD GITHUB URL]",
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
