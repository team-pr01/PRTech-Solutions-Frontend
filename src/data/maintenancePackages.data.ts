import type { Package } from "../components/MaintenanceAndSupportPage/Packages/PackageCard";

export const PACKAGES: Package[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Reliable upkeep for small custom-coded sites",
    bestFor: "Small business websites and low-traffic web apps",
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
    highlights: [
      "Monthly dependency & framework updates",
      "Bug fixing with 48-hour response",
      "Weekly backups + basic uptime monitoring",
      "Monthly security scan + SSL renewal tracking",
    ],
    featureGroups: [
      {
        label: "Maintenance",
        items: [
          "Custom-coded website maintenance",
          "Monthly dependency & framework updates",
          "Bug fixing — 48h response",
          "Minor content and configuration updates",
        ],
      },
      {
        label: "Infrastructure",
        items: [
          "Uptime monitoring (basic)",
          "Weekly backups",
          "Disk and log cleanup",
        ],
      },
      {
        label: "Security",
        items: [
          "Monthly security scan",
          "SSL certificate renewal tracking",
        ],
      },
      {
        label: "Support",
        items: [
          "Email support during business hours",
          "Monthly maintenance summary report",
        ],
      },
    ],
    slaNotes: [
      "Response time: up to 48 business hours for non-critical issues.",
      "Backups retained for 7 days; restore request handled during business hours.",
      "Monthly report includes updates applied, scans run, and uptime summary.",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "For growing products that ship often",
    bestFor: "Growing SaaS products, web apps, and mobile apps",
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
    highlights: [
      "Bi-weekly dependency updates",
      "Bug fixing with 24-hour response",
      "Daily offsite backups + weekly vulnerability scanning",
      "Mobile app bug fixes (iOS & Android)",
    ],
    featureGroups: [
      {
        label: "Maintenance",
        items: [
          "Everything in Basic",
          "Bi-weekly dependency updates",
          "Bug fixing — 24h response",
          "Mobile app bug fixes (iOS & Android)",
          "Regression testing before releases",
        ],
      },
      {
        label: "Infrastructure",
        items: [
          "Daily backups + offsite copy",
          "Server resource and disk monitoring",
        ],
      },
      {
        label: "Security",
        items: [
          "Weekly vulnerability scanning",
          "Dependency security alerts (Snyk/Dependabot)",
        ],
      },
      {
        label: "Performance",
        items: [
          "Performance & Core Web Vitals tuning",
          "Slow query and caching review",
        ],
      },
      {
        label: "Support",
        items: [
          "Priority email + chat support",
          "Monthly health report with recommendations",
        ],
      },
    ],
    slaNotes: [
      "Response time: up to 24 hours for critical and high-priority issues.",
      "Offsite backups retained for 30 days.",
      "App Store / Play Store compatibility updates included for OS releases.",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "For mission-critical systems and apps",
    bestFor: "Mission-critical platforms with strict uptime and SLA needs",
    prices: {
      BDT: 8299,
      INR: 8299,
      USD: 99,
    },
    ctaLabel: "Go Premium",
    ctaHref: "/contact",
    responseChip: "4–8h response",
    outcome:
      "Full-stack coverage with 24/7 monitoring, incident response, and a dedicated account manager.",
    highlights: [
      "Weekly dependency updates + 4–8h bug response",
      "24/7 server monitoring & alerting",
      "24/7 security monitoring + WAF management",
      "Crash monitoring, RCA reports & dedicated manager",
    ],
    featureGroups: [
      {
        label: "Maintenance",
        items: [
          "Everything in Standard",
          "Weekly dependency updates",
          "Bug fixing — 4–8h response",
          "Priority hotfix releases",
        ],
      },
      {
        label: "Infrastructure",
        items: [
          "24/7 server monitoring & alerting",
          "Quarterly recovery drills",
          "Database performance tuning",
          "Disaster recovery runbooks",
        ],
      },
      {
        label: "Security",
        items: [
          "24/7 security monitoring + WAF",
          "CVE tracking and rapid patching",
          "Incident response with escalation paths",
        ],
      },
      {
        label: "Performance & reliability",
        items: [
          "Crash monitoring & RCA reports",
          "Load and bottleneck investigation",
          "Core Web Vitals and mobile startup tuning",
        ],
      },
      {
        label: "Support",
        items: [
          "Dedicated technical account manager",
          "Priority Slack / direct channel",
          "Quarterly service review call",
        ],
      },
    ],
    slaNotes: [
      "Response time: 4–8 hours for critical incidents, 24/7 escalation.",
      "Backups retained for 90 days with quarterly restore verification.",
      "RCA delivered within 48 hours of any P0/P1 incident.",
      "Includes 2 hours/month of minor enhancement work.",
    ],
  },
];