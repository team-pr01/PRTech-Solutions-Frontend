/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";
import {
  animate,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const JOB_OPENINGS = [
  {
    id: "senior-fullstack-engineer",
    title: "Senior Full-Stack Systems Engineer",
    department: "Engineering",
    location: "Remote (Global)",
    workMode: "Remote",
    employmentType: "Full-time",
    experience: "4+ Years",
    compensation: "$120k – $155k + Equity",
    postedAt: "2 days ago",
    featured: true,
    summary:
      "Architect and ship custom web platforms, internal automation tools, and high-throughput APIs tailored around real client workflows.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    responsibilities: [
      "Own end-to-end architecture and delivery of custom client platforms from technical discovery to production launch.",
      "Design resilient relational schemas, REST/GraphQL APIs, and modular React + TypeScript frontends.",
      "Collaborate directly with product designers and founders to translate messy operational bottlenecks into clean digital systems.",
      "Mentor mid-level engineers through thoughtful code reviews and pragmatic architectural decisions.",
    ],
    requirements: [
      "4+ years of production experience with TypeScript, React, and modern Node.js or Go backends.",
      "Strong command of PostgreSQL, data modeling, caching strategies, and cloud infrastructure.",
      "Proven track record of shipping custom systems rather than stitching brittle templates together.",
      "Clear written communication and comfort working in an async-friendly, high-ownership team.",
    ],
    niceToHave: [
      "Experience building workflow automation, CRM integrations, or multi-tenant SaaS products.",
      "Familiarity with Tailwind CSS, Next.js, and CI/CD pipelines.",
    ],
  },
  {
    id: "product-designer-systems",
    title: "Lead Product & UI/UX Designer",
    department: "Design",
    location: "Remote / New York",
    workMode: "Hybrid",
    employmentType: "Full-time",
    experience: "4+ Years",
    compensation: "$110k – $140k + Equity",
    postedAt: "4 days ago",
    featured: true,
    summary:
      "Craft bespoke interfaces, design systems, and frictionless user journeys for complex B2B web apps and high-converting digital products.",
    tags: ["Figma", "Design Systems", "UX Research", "Prototyping"],
    responsibilities: [
      "Lead discovery workshops, user flows, wireframes, and high-fidelity UI craft across web and mobile applications.",
      "Build scalable component libraries and token-driven design systems that mirror frontend engineering standards.",
      "Partner closely with engineers during implementation to preserve visual polish, micro-interactions, and accessibility.",
      "Conduct usability testing and turn user feedback into measurable conversion and retention improvements.",
    ],
    requirements: [
      "4+ years designing B2B SaaS products, custom portals, or complex web applications.",
      "Exceptional typography, layout rhythm, and mastery of Figma variables and auto-layout.",
      "Portfolio demonstrating problem-solving depth—not just surface-level Dribbble shots.",
    ],
    niceToHave: [
      "Working knowledge of HTML, CSS, Tailwind, or motion prototyping.",
      "Experience presenting product strategy directly to executive stakeholders.",
    ],
  },
  {
    id: "frontend-engineer-motion",
    title: "Frontend Engineer (React & Motion)",
    department: "Engineering",
    location: "Remote",
    workMode: "Remote",
    employmentType: "Full-time",
    experience: "2–4 Years",
    compensation: "$90k – $120k",
    postedAt: "1 week ago",
    summary:
      "Turn ambitious design systems into silky-smooth, accessible, performance-obsessed React interfaces.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Animations"],
    responsibilities: [
      "Build reusable, accessible UI components and interactive dashboards with sub-100ms responsiveness.",
      "Implement purposeful micro-interactions, responsive layouts, and Core Web Vitals optimizations.",
      "Work hand-in-hand with designers to refine visual details across desktop, tablet, and mobile viewports.",
    ],
    requirements: [
      "2+ years building production applications in React and TypeScript.",
      "Deep understanding of modern CSS, Tailwind CSS, browser rendering, and state management.",
      "Strong eye for spacing, typography, and interaction polish.",
    ],
    niceToHave: [
      "Experience with Framer Motion, GSAP, or WebGL/Canvas.",
      "Familiarity with automated UI testing (Playwright or Vitest).",
    ],
  },
  {
    id: "technical-product-manager",
    title: "Technical Product Manager",
    department: "Product",
    location: "Hybrid (Austin / Remote)",
    workMode: "Hybrid",
    employmentType: "Full-time",
    experience: "3+ Years",
    compensation: "$115k – $145k",
    postedAt: "1 week ago",
    summary:
      "Bridge client business goals, operational realities, and engineering execution to deliver systems that actually move the needle.",
    tags: ["Roadmapping", "System Discovery", "Agile", "Analytics"],
    responsibilities: [
      "Run technical & operational discovery sessions with clients to uncover growth gaps and manual bottlenecks.",
      "Write crisp PRDs, user stories, and acceptance criteria that empower engineers without micromanagement.",
      "Prioritize scope around measurable business outcomes—lead velocity, automation savings, and adoption.",
    ],
    requirements: [
      "3+ years as a Product Manager in a custom software studio, agency, or B2B SaaS company.",
      "Fluency in technical trade-offs, API integrations, and data modeling concepts.",
      "Exceptional stakeholder communication and structured problem-solving skills.",
    ],
    niceToHave: [
      "Former software engineering or systems analyst background.",
      "Experience with SQL, Mixpanel, or PostHog.",
    ],
  },
  {
    id: "ai-automation-engineer",
    title: "AI & Workflow Automation Engineer",
    department: "Engineering",
    location: "Remote",
    workMode: "Remote",
    employmentType: "Full-time",
    experience: "3+ Years",
    compensation: "$115k – $150k",
    postedAt: "5 days ago",
    featured: true,
    summary:
      "Design intelligent internal pipelines, LLM-assisted workflows, and API automations that eliminate repetitive manual work.",
    tags: ["Python", "TypeScript", "LLMs", "Webhooks", "APIs"],
    responsibilities: [
      "Architect reliable AI-powered agents, document processing pipelines, and event-driven CRM/ERP integrations.",
      "Build evaluation harnesses, guardrails, and observability around LLM and automation workflows.",
      "Identify high-ROI automation opportunities across client operations and internal engineering workflows.",
    ],
    requirements: [
      "3+ years in backend or automation engineering with Python and/or TypeScript.",
      "Hands-on experience integrating third-party APIs, webhooks, queues, and modern LLM APIs.",
      "Pragmatic mindset focused on reliability, latency, and cost-efficiency.",
    ],
    niceToHave: [
      "Experience with vector databases, RAG architectures, or n8n/Temporal.",
    ],
  },
  {
    id: "growth-solutions-strategist",
    title: "Solutions & Growth Strategist",
    department: "Growth & Ops",
    location: "On-site / Hybrid",
    workMode: "On-site",
    employmentType: "Full-time",
    experience: "3+ Years",
    compensation: "$95k – $125k + Bonus",
    postedAt: "2 weeks ago",
    summary:
      "Partner with ambitious founders to diagnose digital bottlenecks and scope custom software engagements built for ROI.",
    tags: ["Consultative Sales", "Digital Strategy", "B2B", "Scoping"],
    responsibilities: [
      "Lead consultative discovery calls with prospective partners to understand their funnel, ops, and system gaps.",
      "Collaborate with engineering and design leads to craft tailored solution proposals and ROI projections.",
      "Maintain long-term strategic relationships with key accounts post-launch.",
    ],
    requirements: [
      "3+ years in B2B solutions consulting, digital agency growth, or technical account management.",
      "Strong understanding of modern web architectures, CRM ecosystems, and conversion optimization.",
      "Empathetic listener who thrives on solving real business problems rather than pushing canned pitches.",
    ],
    niceToHave: [
      "Experience selling custom software builds ($50k–$250k+ engagements).",
    ],
  },
];

interface HeroStat {
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
}

const HERO_STATS: HeroStat[] = [
  { value: "40+", numericTarget: 40, suffix: "+", label: "Product Builders" },
  { value: "Remote", label: "Async-First Culture" },
  { value: "96%", numericTarget: 96, suffix: "%", label: "Team Retention" },
  {
    value: "100%",
    numericTarget: 100,
    suffix: "%",
    label: "Custom Architecture",
  },
];

const AnimatedHeroStatCard = ({
  stat,
  index,
  shouldReduceMotion,
}: {
  stat: HeroStat;
  index: number;
  shouldReduceMotion: boolean | null;
}) => {
  const [count, setCount] = useState<number>(
    shouldReduceMotion || stat.numericTarget === undefined
      ? (stat.numericTarget ?? 0)
      : 0
  );

  useEffect(() => {
    if (stat.numericTarget === undefined) return;
    if (shouldReduceMotion) {
      setCount(stat.numericTarget);
      return;
    }

    const controls = animate(0, stat.numericTarget, {
      duration: 1.5,
      delay: 0.45 + index * 0.08,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setCount((prev) => (prev === rounded ? prev : rounded));
      },
    });

    return () => controls.stop();
  }, [stat.numericTarget, index, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay: 0.4 + index * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      className="rounded-2xl border border-neutral-81 bg-neutral-15 px-4 py-5 backdrop-blur-sm"
    >
      <div className="font-Manrope text-2xl md:text-3xl font-bold text-white">
        {stat.numericTarget !== undefined
          ? `${count}${stat.suffix ?? ""}`
          : stat.value}
      </div>
      <div className="mt-1 text-xs md:text-sm text-neutral-93">{stat.label}</div>
    </motion.div>
  );
};

const CareerHero = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleOpenPositionsClick = () => {
    const element = document.getElementById("open-positions");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const handleHiringProcessClick = () => {
    const element = document.getElementById("hiring-process");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const fadeUpVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: (delay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay,
        ease: EASE_OUT_EXPO,
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-gradient-our-work-hero-bg pt-30 md:pt-32 lg:pt-44 3xl:pt-48 pb-20 md:pb-28 3xl:pb-32">
      {/* Subtle decorative grid & radial ambient glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 25%, black 20%, transparent 100%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-180 -translate-x-1/2 rounded-full bg-primary-10/20 blur-[110px]"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                opacity: [0.65, 1, 0.65],
              }
        }
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 text-center">
        {/* Top Pill Badge */}
        <motion.div
          className="bg-white rounded-3xl px-2 sm:px-4 py-1 flex items-center justify-center gap-2 w-fit mx-auto"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.05}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-35 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-10" />
          </span>
          <span className="subHeading text-neutral-65 text-[9px] md:text-xs font-semibold leading-6">
            We&apos;re Hiring Builders &amp; Thinkers ({JOB_OPENINGS.length}{" "}
            Open Roles)
          </span>
          {/* <button onClick={handleScrollToTestimonial} className="text-primary-10 underline">See Reviews ↓</button> */}
        </motion.div>

        {/* Main Heading matching your exact format */}
        <motion.h1
          className="heading text-white text-center max-w-262 mx-auto mt-5"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.14}
        >
          Build{" "}
          <span className="font-Playfair-Display italic font-medium text-primary-35">
            Custom Digital Systems
          </span>{" "}
          With People Who Care About Craft
        </motion.h1>

        {/* Subtitle matching your exact format */}
        <motion.p
          className="description max-w-180 2xl:max-w-205 mx-auto mt-6 text-neutral-99/85"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.22}
        >
          We don&apos;t ship cookie-cutter templates or chase busywork. Join a
          high-ownership team of engineers, designers, and strategists building
          software that solves real business bottlenecks.
        </motion.p>

        {/* Hero CTA Buttons */}
        <motion.div
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.3}
        >
          <motion.div
            className="w-full sm:w-auto"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <button
              onClick={handleHiringProcessClick}
              type="button"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-neutral-83 bg-neutral-15 px-7 py-3.5 text-sm md:text-base font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-primary-35/60 hover:bg-neutral-81"
            >
              View Hiring Process
            </button>
          </motion.div>

          <motion.div
            className="w-full sm:w-auto"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <button
              onClick={handleOpenPositionsClick}
              type="button"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-primary-button px-7 py-3.5 text-sm md:text-base font-semibold text-white shadow-button transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5"
            >
              <span>Explore Open Roles</span>
              <motion.svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </motion.svg>
            </button>
          </motion.div>
        </motion.div>

        {/* Divider line */}
        <motion.div
          className="mx-auto mt-8 md:mt-14 h-px max-w-3xl bg-gradient-why-work-with-us-section-divider"
          initial={{ opacity: 0, scaleX: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.36, ease: EASE_OUT_EXPO }}
        />

        {/* Key Stats Row */}
        <div className="mx-auto t-8 md:mt-10 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4">
          {HERO_STATS.map((stat, index) => (
            <AnimatedHeroStatCard
              key={stat.label}
              stat={stat}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerHero;