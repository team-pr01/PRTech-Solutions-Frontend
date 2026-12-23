import { useState } from "react";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import StrategicConsultModal from "../../Shared/StrategicConsultModal/StrategicConsultModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MaintenanceAndSupportHeroProps {
  onExplorePackages?: () => void;
}

interface CoverageHighlight {
  title: string;
  subtitle: string;
  metric: string;
  icon: React.ReactNode;
}

const MaintenanceAndSupportHero = ({
  onExplorePackages,
}: MaintenanceAndSupportHeroProps) => {
  const [isStrategicConsultModalOpen, setIsStrategicConsultModalOpen] =
    useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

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

  const badgeFloatLeft = shouldReduceMotion
    ? undefined
    : {
        y: [0, -6, 0],
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };

  const badgeFloatRight = shouldReduceMotion
    ? undefined
    : {
        y: [0, 6, 0],
        transition: {
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };

  const handleScrollToPackages = () => {
    if (onExplorePackages) {
      onExplorePackages();
      return;
    }

    const packagesSection = document.getElementById("maintenance-packages");
    if (packagesSection) {
      packagesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const coverageHighlights: CoverageHighlight[] = [
    {
      title: "Websites & Web Apps",
      subtitle: "Security patches, CMS/core updates & speed optimization.",
      metric: "99.9% Uptime",
      icon: (
        <svg
          className="w-5 h-5 text-primary-35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 18v2" />
          <path d="m9 10 2 2-2 2" />
          <path d="M13 14h2" />
        </svg>
      ),
    },
    {
      title: "Mobile App Care",
      subtitle: "iOS/Android compatibility, store builds & crash fixes.",
      metric: "OS Ready",
      icon: (
        <svg
          className="w-5 h-5 text-primary-35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
          <path d="M10 6h4" />
        </svg>
      ),
    },
    {
      title: "Security & Bug Fixing",
      subtitle:
        "CVE patching, vulnerability cleanup & rapid defect resolution.",
      metric: "24/7 Protected",
      icon: (
        <svg
          className="w-5 h-5 text-primary-35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "24/7 Monitoring & SLA",
      subtitle: "Automated daily backups, malware scans & fast response.",
      metric: "< 2h Response",
      icon: (
        <svg
          className="w-5 h-5 text-primary-35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-our-work-hero-bg pt-28 pb-12 xs:pt-30 xs:pb-14 sm:pt-34 sm:pb-16 md:pt-38 md:pb-18 lg:pt-42 lg:pb-20 xl:pt-46 xl:pb-22 2xl:pt-50 2xl:pb-24">
      {/* Layered Homepage Hero Background */}
      <motion.img
        src={IMAGES.heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-75"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Ambient Top Radial Glow & Subtle Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] sm:w-135 lg:w-190 h-55 sm:h-75 rounded-full bg-primary-55 blur-3xl opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-why-work-with-us-section-divider"
      />

      <Container>
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Service Eyebrow Badge */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="inline-flex items-center gap-2 rounded-full border border-primary-65 bg-primary-30 px-3.5 py-1.5 sm:px-4 sm:py-2 backdrop-blur-md shadow-chip"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-10 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-10" />
            </span>
            <span className="font-Inter text-[11px] xs:text-xs sm:text-sm font-medium tracking-wide text-primary-40">
              Proactive Maintenance &amp; Support Services
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="heading text-white text-center max-w-262 mx-auto mt-5 sm:mt-6"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.15}
          >
            Keep Your{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-35">
              Digital Systems
            </span>{" "}
            Fast, Secure &amp; Always Online
          </motion.h1>

          {/* Description + Floating Agency/SLA Cursor Badges (lg+ to prevent crowding on 360px/768px) */}
          <div className="font-Inter font-medium flex items-center justify-between gap-4 w-full max-w-280 mx-auto mt-4 sm:mt-5 2xl:mt-6">
            {/* Left Floating Badge */}
            <motion.div
              className="hidden lg:block relative shrink-0 -mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.35}
            >
              <motion.div animate={badgeFloatLeft}>
                <img
                  src={ICONS.cursorTop}
                  alt=""
                  aria-hidden="true"
                  className="absolute -right-3 -top-7"
                />
                <div className="bg-primary-10 rounded-xl border border-white px-3.5 py-2.5 text-white text-sm whitespace-nowrap shadow-chip">
                  24/7 Care
                </div>
              </motion.div>
            </motion.div>

            {/* Core Value Proposition */}
            <motion.p
              className="description text-neutral-99 max-w-155 xl:max-w-180 2xl:max-w-205 mx-auto"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.25}
            >
              From websites and mobile apps to UI/UX refinements and graphic
              design updates, PRTech Solutions handles security patches, uptime
              monitoring, backups, and ongoing improvements—on flexible monthly
              or annual plans.
            </motion.p>

            {/* Right Floating Badge */}
            <motion.div
              className="hidden lg:block relative shrink-0 mt-14"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.4}
            >
              <motion.div animate={badgeFloatRight}>
                <img
                  src={ICONS.cursorTop}
                  alt=""
                  aria-hidden="true"
                  className="absolute -left-3 -top-7 rotate-280"
                />
                <div className="bg-white rounded-xl border border-primary-10 px-3.5 py-2.5 text-neutral-20 text-sm whitespace-nowrap shadow-chip">
                  99.9% SLA
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col md:flex-row items-stretch sm:items-center justify-center gap-3.5 md:gap-6 w-full sm:w-auto mt-6 sm:mt-7 lg:mt-8 2xl:mt-10"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            <motion.div
              className="w-full sm:w-auto"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                variant="tertiary"
                onClick={handleScrollToPackages}
                label="Checkout Monthly & Yearly Plans"
                className="w-full md:w-fit"
              />
            </motion.div>

            <motion.div
              className="w-full sm:w-auto"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                onClick={() => setIsStrategicConsultModalOpen(true)}
                label="Get a Free System Health Audit"
                className="w-full md:w-fit"
              />
            </motion.div>
          </motion.div>

          {/* Service Coverage & SLA Strip */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.45}
            className="w-full max-w-280 mx-auto mt-10 sm:mt-12 lg:mt-14 2xl:mt-16"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4 lg:gap-5 text-left">
              {coverageHighlights.map((item) => (
                <div
                  key={item.title}
                  className="group relative rounded-2xl border border-neutral-81 bg-gradient-key-solution-card p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-primary-65"
                >
                  {/* Top row: Icon + Metric pill */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl border border-neutral-83 bg-gradient-service-card-icon-bg shrink-0">
                      {item.icon}
                    </div>
                    <span className="font-Inter text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary-30 border border-primary-55 text-primary-35 whitespace-nowrap">
                      {item.metric}
                    </span>
                  </div>

                  {/* Card Text */}
                  <h2 className="font-Manrope text-base font-semibold text-white group-hover:text-primary-40 transition-colors">
                    {item.title}
                  </h2>
                  <p className="font-Inter text-xs sm:text-[13px] leading-5 text-neutral-76 mt-1.5">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>

      <StrategicConsultModal
        isModalOpen={isStrategicConsultModalOpen}
        setIsModalOpen={setIsStrategicConsultModalOpen}
        showServiceContext={false}
      />
    </section>
  );
};

export default MaintenanceAndSupportHero;
