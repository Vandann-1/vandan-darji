export interface MaintenanceTierPrice {
  label: string;
  price: string;
}

export interface MaintenancePlan {
  id: "essential" | "growth" | "premium";
  name: string;
  badge?: string;
  tagline: string;
  bestFor: string;
  startingPrice: string;
  ctaLabel: string;
  recommended: boolean;
  iconType: "monitor" | "showcase" | "mark";
  pricing: MaintenanceTierPrice[];
  includedHeading: string;
  includedAccent: "neutral" | "blue";
  features: string[];
  badges: string[];
}

export const maintenanceData = {
  eyebrow: "Care & Maintenance Plans",
  headingHighlight: "Maintenance",
  headingSuffix: "& Support Plans.",
  subtitle:
    "Keep your product secure, fast, and always improving — starting at ₹3,000/mo",
  footnote:
    "All plans are billed monthly. 10% discount on annual commitment. Hosting costs are separate — you pay your hosting provider directly.",
  customCtaPrefix: "Need a custom plan?",
  customCtaLabel: "Talk to us",
  plans: [
    {
      id: "essential",
      name: "Essential Care",
      tagline: "Keep it running, secure, and backed up.",
      bestFor:
        "Clients who just need stability and peace of mind post-launch.",
      startingPrice: "₹3,000",
      ctaLabel: "Choose Essential",
      recommended: false,
      iconType: "monitor",
      pricing: [
        { label: "Static / Landing Page", price: "₹3,000/mo" },
        { label: "Business Website", price: "₹5,000/mo" },
        { label: "E-Commerce", price: "₹8,000/mo" },
        { label: "SaaS / Web App", price: "₹12,000/mo" },
        { label: "Mobile App (Single)", price: "₹10,000/mo" },
        { label: "Mobile App (iOS + Android)", price: "₹15,000/mo" },
      ],
      includedHeading: "What's Included",
      includedAccent: "neutral",
      features: [
        "24/7 uptime monitoring & automated alerts",
        "Daily automated backups + monthly restore test",
        "Security patching & dependency updates",
        "SSL & domain renewal management",
        "Bug fixes — up to 4 hrs/month (critical only)",
        "Monthly health report (uptime %, performance snapshot)",
        "Email support — 48-hour response SLA",
      ],
      badges: ["48-HR SLA", "4 HRS/MO"],
    },
    {
      id: "growth",
      name: "Growth",
      badge: "Recommended",
      tagline: "Keep it running AND improving.",
      bestFor:
        "Active products that need regular updates, content changes, and performance tuning.",
      startingPrice: "₹7,000",
      ctaLabel: "Choose Growth",
      recommended: true,
      iconType: "showcase",
      pricing: [
        { label: "Static / Landing Page", price: "₹7,000/mo" },
        { label: "Business Website", price: "₹12,000/mo" },
        { label: "E-Commerce", price: "₹18,000/mo" },
        { label: "SaaS / Web App", price: "₹25,000/mo" },
        { label: "Mobile App (Single)", price: "₹20,000/mo" },
        { label: "Mobile App (iOS + Android)", price: "₹30,000/mo" },
      ],
      includedHeading: "Everything in Essential, plus",
      includedAccent: "blue",
      features: [
        "Bug fixes + minor improvements — up to 10 hrs/month",
        "Performance optimization (Core Web Vitals, DB queries, load speed)",
        "Content updates — up to 5/month",
        "Third-party API & integration health checks",
        "App store compliance updates (mobile)",
        "Monthly analytics review + recommendations",
        "Priority WhatsApp + email support — 24-hour SLA",
        "Staging environment maintenance",
      ],
      badges: ["24-HR SLA", "10 HRS/MO"],
    },
    {
      id: "premium",
      name: "Premium",
      tagline: "A dev team on retainer.",
      bestFor:
        "Business-critical platforms that need dedicated attention, fast turnaround, and continuous development.",
      startingPrice: "₹20,000",
      ctaLabel: "Choose Premium",
      recommended: false,
      iconType: "mark",
      pricing: [
        { label: "Business Website", price: "₹20,000/mo" },
        { label: "E-Commerce", price: "₹35,000/mo" },
        { label: "SaaS / Web App", price: "₹50,000/mo" },
        { label: "Mobile App (Single)", price: "₹35,000/mo" },
        { label: "Mobile App (iOS + Android)", price: "₹55,000/mo" },
        { label: "Full Stack (Web + Mobile + Admin)", price: "₹75,000/mo" },
      ],
      includedHeading: "Everything in Growth, plus",
      includedAccent: "blue",
      features: [
        "Dev hours — up to 25 hrs/month (features, enhancements, refactors)",
        "Database optimization & scaling support",
        "CI/CD pipeline maintenance",
        "Server & infrastructure management",
        "Priority bug fixes — 4-hour response, same-day resolution for critical",
        "Quarterly security audit",
        "Dedicated WhatsApp group + monthly strategy call",
        "Up to 5 unused dev hours roll over to next month",
      ],
      badges: ["4-HR SLA", "25 HRS/MO"],
    },
  ] satisfies MaintenancePlan[],
};
