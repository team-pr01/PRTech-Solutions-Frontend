import type { Package } from "../components/MaintenanceAndSupportPage/Packages/PackageCard";

export const PACKAGES: Package[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Reliable upkeep for small custom-coded sites",
    prices: {
      BDT: 3599,
      INR: 3599,
      USD: 43,
    },
    ctaLabel: "Start with Basic",
    ctaHref: "/contact",
    responseChip: "48h response",
    outcome:
      "Keeps your site patched, backed up, and monitored — without the overhead of a full retainer.",
    featureGroups: [
      {
        label: "Maintenance",
        items: [
          "Custom-coded website maintenance",
          "Monthly dependency & framework updates",
          "Bug fixing — 48h response",
        ],
      },
      {
        label: "Infrastructure",
        items: ["Uptime monitoring (basic)", "Weekly backups"],
      },
      {
        label: "Security",
        items: ["Monthly security scan"],
      },
      {
        label: "Support",
        items: ["Email support"],
      },
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "For growing products that ship often",
    prices: {
      BDT: 4999,
      INR: 4999,
      USD: 60,
    },
    popular: true,
    ctaLabel: "Choose Standard",
    ctaHref: "/contact",
    responseChip: "24h response",
    outcome:
      "Covers both your website and mobile apps with faster response and deeper monitoring.",
    featureGroups: [
      {
        label: "Maintenance",
        items: [
          "Everything in Basic",
          "Bi-weekly dependency updates",
          "Bug fixing — 24h response",
          "Mobile app bug fixes (iOS & Android)",
        ],
      },
      {
        label: "Infrastructure",
        items: ["Daily backups + offsite copy"],
      },
      {
        label: "Security",
        items: ["Weekly vulnerability scanning"],
      },
      {
        label: "Performance",
        items: ["Performance & Core Web Vitals tuning"],
      },
      {
        label: "Support",
        items: ["Priority email + chat support"],
      },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "For mission-critical systems and apps",
    prices: {
      BDT: 8200,
      INR: 8200,
      USD: 98,
    },
    ctaLabel: "Go Premium",
    ctaHref: "/contact",
    responseChip: "4–8h response",
    outcome:
      "Full-stack coverage with 24/7 monitoring, incident response, and a dedicated account manager.",
    featureGroups: [
      {
        label: "Maintenance",
        items: [
          "Everything in Standard",
          "Weekly dependency updates",
          "Bug fixing — 4–8h response",
        ],
      },
      {
        label: "Infrastructure",
        items: ["24/7 server monitoring & alerting", "Quarterly recovery drills"],
      },
      {
        label: "Security",
        items: ["24/7 security monitoring + WAF"],
      },
      {
        label: "Performance & reliability",
        items: ["Crash monitoring & RCA reports"],
      },
      {
        label: "Support",
        items: ["Dedicated technical account manager"],
      },
    ],
  },
];