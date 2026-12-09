export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: "linkedin" | "github" | "instagram" | "email";
  label: string;
  /**
   * Set your live profile URL (or mailto:you@domain.com for email).
   * Leave empty while unconfigured so the site never links to a broken or invented URL.
   */
  href: string;
  displayValue: string;
}

export const siteConfig = {
  name: "Vandan Darji",
  wordmark: "VANDAN DARJI",
  title: "Vandan Darji — Developer, Entrepreneur & CEO of V2 Labs Global",
  description:
    "I build digital products, modern web applications and technology-driven solutions that help businesses move forward.",
  tagline: "Think. Build. Innovate. Scale.",
  brandHeadline: "Turning Ideas Into Digital Experiences.",
  footerTagline: "Building ideas into meaningful digital experiences.",
  footerSignOff: "Designed & Developed with purpose.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  company: {
    name: "V2 Labs Global",
    roleHero: "Freelancer · CEO & Founder — V2 Labs Global.",
    roleAbout: "Freelancer & CEO & Founder at V2 Labs Global.",
    roleLeadership: "CEO & Co-Founder",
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
    focus: "Software Development, SaaS and AI-powered applications",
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
   * Editable social & contact configuration.
   * Replace the empty `href` strings with your verified profile URLs and email address.
   */
  socialLinks: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "",
      displayValue: "Configure LinkedIn URL in data/site.ts",
    },
    {
      id: "github",
      label: "GitHub",
      href: "",
      displayValue: "Configure GitHub URL in data/site.ts",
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
      href: "mailto:vandandarji13@gmail.com",
      displayValue: "vandandarji13@gmail.com",
    },
  ] satisfies SocialLink[],
};
