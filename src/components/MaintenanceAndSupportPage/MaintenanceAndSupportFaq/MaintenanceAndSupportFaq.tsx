import { motion, useReducedMotion, type Variants } from "framer-motion";
import Accordion from "../../Reusable/Accordion/Accordion";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MaintenanceAndSupportFaq = () => {
  const shouldReduceMotion = useReducedMotion();

  const accordingData = [
    {
      title: "Do you maintain custom-coded websites or only WordPress/CMS?",
      description:
        "Custom-coded websites and web apps only. We do not maintain WordPress, Shopify, or plugin-based CMS builds. We work directly from your actual codebase — React, Next.js, Laravel, Django, Node.js, or any bespoke stack — and take ownership of dependency upgrades, bug fixes, and release stability.",
    },
    {
      title: "Can you take over maintenance of a site or app built by another team?",
      description:
        "Yes. We start with a technical audit of your codebase, dependencies, server setup, and security posture. Once onboarded, we document the stack, set up monitoring and backups, and begin handling updates and bug fixes — whether we built the system originally or not.",
    },
    {
      title: "How fast do you respond to bugs and critical incidents?",
      description:
        "Response time depends on your plan: 48 hours on Basic, 24 hours on Standard, and 4–8 hours on Premium for critical issues. Premium also includes 24/7 server and security monitoring with immediate escalation on downtime or intrusion alerts.",
    },
    {
      title: "Do you fix bugs in existing code you didn't write?",
      description:
        "Yes. We regularly inherit legacy or third-party codebases. We triage defects by severity (P0–P3), reproduce the issue, fix the root cause rather than patching symptoms, and run regression checks before every release so old features don't break.",
    },
    {
      title: "What does mobile app maintenance cover for iOS and Android?",
      description:
        "Crash monitoring and P0/P1 fixes, OS compatibility updates for new iOS and Android releases, security patches, dependency/SDK updates, startup and memory performance tuning, and App Store / Play Store submission and review handling.",
    },
    {
      title: "What is included in server maintenance?",
      description:
        "24/7 uptime monitoring and alerting, firewall and TLS hardening, OS and middleware patches, database maintenance, disk and log cleanup, scheduled backups with verified restore drills, and documented disaster recovery runbooks.",
    },
    {
      title: "How do you handle security monitoring and patching?",
      description:
        "We track CVEs, scan dependencies (Snyk/Dependabot), remediate OWASP Top 10 risks, manage WAF rules, scan for malware and injected code, renew SSL certificates, and provide root cause analysis (RCA) after any incident.",
    },
    {
      title: "Can I switch between monthly and yearly billing or upgrade plans?",
      description:
        "Yes. You can switch between monthly and yearly billing at any time — yearly billing saves you 2 months. You can also upgrade, downgrade, or cancel your plan without lock-in; changes apply from the next billing cycle.",
    },
    {
      title: "Is there a setup fee, and can you build a custom plan?",
      description:
        "There is no setup fee for standard plans. If you have a multi-server architecture, compliance requirements, or need a dedicated engineer on call, we scope a custom plan around your stack and SLA needs.",
    },
  ];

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
    <div className="bg-gradient-faq-bg font-Manrope py-12 md:py-18 2xl:py-25">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between gap-10 xl:gap-14 2xl:gap-20">
          {/* Header */}
          <div className="w-full lg:w-[40%] block lg:sticky top-40 self-start">
            <motion.div
              className="flex items-center gap-2"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.05}
            >
              <div className="size-4 rounded-full border-2 border-primary-10 flex items-center justify-center">
                <motion.div
                  className="size-1.5 rounded-full bg-primary-10"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: [1, 1.35, 1],
                          opacity: [0.8, 1, 0.8],
                        }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
              <p className="text-neutral-70 subHeading">FAQ</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5 max-w-120"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.15}
            >
              Maintenance{" "}
              <span className="font-Playfair-Display italic font-medium">
                &amp; Support
              </span>{" "}
              <span className="text-primary-10">Questions</span>
            </motion.h2>

            <motion.p
              className="mt-4 text-sm md:text-[15px] text-neutral-80 leading-relaxed max-w-md"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              Everything you need to know about how we maintain custom-coded
              websites, mobile apps, and servers — response times, security
              coverage, and plan changes.
            </motion.p>
          </div>

          {/* Accordion */}
          <motion.div
            className="w-full lg:w-[60%]"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.2}
          >
            <Accordion accordingData={accordingData} />
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default MaintenanceAndSupportFaq;