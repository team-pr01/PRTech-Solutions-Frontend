import { useState, type ReactNode } from "react";
import Container from "../../Reusable/Container/Container";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MaintenanceCategory {
  id: string;
  index: string;
  title: string;
  tagline: string;
  positioning: string;
  description: string;
  bullets: string[];
  callout: string;
  icon: ReactNode;
}

const MAINTENANCE_CATEGORIES: MaintenanceCategory[] = [
  {
    id: "website-maintenance",
    index: "01",
    title: "Website Maintenance",
    tagline: "Custom-coded websites — no CMS, no WordPress",
    positioning:
      "No CMS. No WordPress. Just your actual codebase, maintained by engineers who understand it.",
    description:
      "We maintain websites built with custom code — whether it's a React/Next.js frontend, a Laravel/Django/Node.js backend, or a fully bespoke stack. There are no plugin updates to rely on and no vendor pushing patches for you. We take ownership of your dependency lifecycle, your code health, and your release stability.",
    bullets: [
      "Dependency and framework upgrades — tracking and merging updates before they become liabilities",
      "Bug fixing and defect triage — functional errors, broken pages, API failures, prioritized by severity (P0–P3)",
      "Performance optimization — slow query tuning, caching, and Core Web Vitals improvements (LCP, CLS, TTFB)",
      "Regression testing — automated and manual checks before every release",
      "Minor feature enhancements — small improvements without full re-development",
      "Content and configuration updates — handled through your codebase, not a dashboard",
      "SSL and domain lifecycle management — certificate renewal and expiry tracking",
    ],
    callout:
      "Because your site is custom-coded, no one else will patch it for you. We do.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <path d="m10 13-2 2 2 2" />
        <path d="m14 13 2 2-2 2" />
      </svg>
    ),
  },
  {
    id: "mobile-app-support",
    index: "02",
    title: "Mobile App Support",
    tagline: "iOS & Android bug fixing, OS compatibility, crash monitoring",
    positioning:
      "Keep your app stable across every OS update and every release cycle.",
    description:
      "For clients with custom-developed iOS and Android applications, we provide ongoing bug fixing, crash monitoring, and compatibility maintenance. We work from your actual codebase — not a no-code builder — and stay ahead of OS changes that break apps every year.",
    bullets: [
      "Crash monitoring and repair — P0/P1 troubleshooting with crash log analysis via Sentry/Firebase",
      "OS compatibility updates — adapting to new iOS and Android versions and deprecated APIs",
      "Security patches — responding to critical vulnerabilities and updating dependencies",
      "Performance optimization — startup time, memory usage, and network request tuning",
      "App Store maintenance — version submission, metadata updates, and review rejection handling",
      "Third-party SDK and API updates — keeping payment, analytics, and auth integrations compatible",
    ],
    callout:
      "Every September, a new iOS ships. We make sure your app doesn't break with it.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M10 5h4" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    id: "server-maintenance",
    index: "03",
    title: "Server Maintenance",
    tagline:
      "Server monitoring, backups, security hardening, uptime management",
    positioning: "Your server should be boring. We make it boring.",
    description:
      "We manage the infrastructure layer beneath your website and apps — monitoring, patching, hardening, and backing up. Whether it's a single VPS or a multi-node cloud setup, we keep it secure, available, and recoverable.",
    bullets: [
      "Uptime monitoring and alerting — 24/7 detection with immediate escalation on downtime",
      "Server security hardening — firewall config, brute-force protection, TLS configuration",
      "Operating system and middleware updates — OS patches, web server and database updates",
      "Backup and recovery drills — scheduled backups with verified restore procedures",
      "Disk and resource cleanup — emergency disk handling, log rotation, leak investigation",
      "Database maintenance — index optimization, slow query monitoring, backup strategy",
      "Disaster recovery planning — documented runbooks and periodic recovery testing",
    ],
    callout: "A backup you've never restored is not a backup. We test yours.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="6" rx="1.5" />
        <rect x="3" y="10" width="18" height="6" rx="1.5" />
        <path d="M7 6h.01" />
        <path d="M7 13h.01" />
        <path d="M11 6h6" />
        <path d="M11 13h6" />
        <path d="M6 19h12" />
        <path d="M12 16v3" />
      </svg>
    ),
  },
  {
    id: "security-and-monitoring",
    index: "04",
    title: "Security & Monitoring",
    tagline:
      "Malware scans, SSL renewal, vulnerability patching, 24/7 alerts",
    positioning:
      "Custom code means custom attack surface. We watch it continuously.",
    description:
      "Security for custom-coded systems is not a plugin you install — it's a continuous process of scanning, patching, and monitoring. We cover the full chain from vulnerability detection to incident response, with 24/7 alerting so issues are caught before they become breaches.",
    bullets: [
      "Malware scanning and cleanup — file scanning, abnormal code detection, injected code removal",
      "SSL certificate renewal and management — automated renewal and expiry monitoring",
      "Vulnerability patching — CVE tracking, OWASP Top 10 remediation, dependency scanning (Snyk/Dependabot)",
      "24/7 alerts and incident response — real-time anomaly alerting with escalation paths",
      "Web Application Firewall (WAF) management — blocking malicious traffic and attack patterns",
      "Log monitoring and anomaly detection — error log aggregation and abnormal traffic alerts",
      "Root cause analysis (RCA) — documented cause, impact, and prevention after any incident",
    ],
    callout: "No plugin will patch your custom code. Our security team will.",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const WhatWeMaintain = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    MAINTENANCE_CATEGORIES[0].id
  );

  const active =
    MAINTENANCE_CATEGORIES.find((c) => c.id === activeId) ??
    MAINTENANCE_CATEGORIES[0];

  return (
    <section
      aria-labelledby="what-we-maintain-heading"
      className="sectionPadding font-Manrope bg-white"
    >
      <Container>
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-neutral-10">
          <div className="max-w-xl">
            <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-primary-10 mb-3">
              Custom-coded systems only
            </p>
            <h2
              id="what-we-maintain-heading"
              className="text-neutral-70 heading leading-tight"
            >
              What{" "}
              <span className="font-Playfair-Display italic font-normal">
                We
              </span>{" "}
              <span className="text-primary-10">Maintain</span>
            </h2>
          </div>

          <p className="text-base text-neutral-70 leading-relaxed max-w-md lg:text-right">
            Custom-coded systems only — no CMS, no WordPress. We maintain what
            we built, and what others built too.
          </p>
        </div>

        {/* Tabs */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto border-b border-neutral-10">
          <div
            role="tablist"
            aria-label="Maintenance categories"
            className="flex items-center gap-7 sm:gap-10 min-w-max"
          >
            {MAINTENANCE_CATEGORIES.map((category) => {
              const isActive = activeId === category.id;
              return (
                <button
                  key={category.id}
                  id={`tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  className={`relative py-5 flex items-center gap-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-10 rounded-sm ${
                    isActive
                      ? "text-neutral-70"
                      : "text-neutral-73 hover:text-neutral-70"
                  }`}
                >
                  <span
                    className={`text-xs font-bold tabular-nums tracking-wider transition-colors duration-200 ${
                      isActive ? "text-primary-10" : "text-neutral-73"
                    }`}
                  >
                    {category.index}
                  </span>
                  <span>{category.title}</span>

                  {isActive && (
                    <motion.span
                      layoutId="maintain-active-underline"
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="absolute bottom-0 left-0 right-0 h-0.75 rounded-full bg-primary-10"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="grid lg:grid-cols-12 gap-10 lg:gap-14 pt-10 lg:pt-12 items-start"
          >
            {/* Left column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary-40 border border-primary-70 text-primary-10">
                  {active.icon}
                </span>
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-neutral-73">
                  Category {active.index}
                </span>
              </div>

              <h3 className="mt-5 text-2xl sm:text-[32px] font-semibold text-neutral-70 tracking-tight leading-tight">
                {active.title}
              </h3>

              <p className="mt-2.5 text-[15px] font-medium text-neutral-73 leading-relaxed">
                {active.tagline}
              </p>

              {/* Positioning highlight card */}
              <div className="mt-6 rounded-2xl bg-neutral-78 border border-primary-70 px-5 py-4">
                <p className="text-[15px] font-semibold text-neutral-65 leading-relaxed">
                  {active.positioning}
                </p>
              </div>

              <p className="mt-5 text-[15px] text-neutral-70 leading-7">
                {active.description}
              </p>

              {/* Callout */}
              <div className="mt-6 rounded-2xl bg-primary-40 border border-primary-70 border-l-4 border-l-primary-10 px-4 py-4">
                <p className="text-sm font-semibold text-neutral-65 leading-relaxed">
                  {active.callout}
                </p>
              </div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-10">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-neutral-73">
                  Included scope
                </p>
                {/* <span className="text-xs font-semibold text-primary-10 tabular-nums">
                  {active.bullets.length} items
                </span> */}
              </div>

              <ul className="divide-y divide-neutral-10">
                {active.bullets.map((bullet, bIdx) => {
                  const [lead, detail] = bullet.split(" — ");
                  return (
                    <li
                      key={bIdx}
                      className="py-4 flex items-start gap-4 group"
                    >
                      <span
                        aria-hidden="true"
                        className="shrink-0 flex items-center justify-center w-7 h-7 rounded-lg bg-primary-40 text-primary-10 text-xs font-bold tabular-nums mt-0.5"
                      >
                        {String(bIdx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        {detail ? (
                          <>
                            <p className="text-[15px] font-semibold text-neutral-70 leading-snug">
                              {lead}
                            </p>
                            <p className="mt-1 text-sm text-neutral-73 leading-relaxed">
                              {detail}
                            </p>
                          </>
                        ) : (
                          <p className="text-[15px] text-neutral-70 leading-relaxed">
                            {bullet}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default WhatWeMaintain;