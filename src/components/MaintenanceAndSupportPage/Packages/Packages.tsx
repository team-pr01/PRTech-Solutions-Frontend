/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import Container from "../../Reusable/Container/Container";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import PackageCard, { type Currency, type Package } from "./PackageCard";
import { PACKAGES } from "../../../data/maintenancePackages.data";
import ChoosePackageModal from "../ChoosePackageModal/ChoosePackageModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type BillingCycle = "monthly" | "yearly";

const detectCurrency = (): Currency => {
  if (typeof window === "undefined") return "USD";

  try {
    // 1. Locale-based detection
    const locale = navigator.language || "";
    const region = locale.split("-")[1]?.toUpperCase();
    if (region === "BD") return "BDT";
    if (region === "IN") return "INR";

    // 2. Timezone fallback
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz === "Asia/Dhaka") return "BDT";
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "INR";
  } catch {
    // ignore — fall through to default
  }

  // 3. Default
  return "USD";
};

const Packages = () => {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const [currency, setCurrency] = useState<Currency>("USD");
  const shouldReduceMotion = useReducedMotion();

  // Modal state
  const [isChooseModalOpen, setIsChooseModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const handleChoosePackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsChooseModalOpen(true);
  };

  // Detect on mount (client only). Runs once.
  useEffect(() => {
    setCurrency(detectCurrency());
  }, []);

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: (delay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, delay, ease: EASE_OUT_EXPO },
    }),
  };

  return (
    <section
      id="maintenance-packages"
      aria-labelledby="packages-heading"
      className="relative font-Manrope overflow-hidden bg-neutral-16"
    >
      {/* Dark cinematic backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(6,160,237,0.28) 0%, rgba(3,0,19,0) 70%), linear-gradient(180deg, #030013 0%, #0d1431 45%, #030013 100%)",
        }}
      />

      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(70% 60% at 50% 30%, black 0%, transparent 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-why-work-with-us-section-divider"
      />

      <Container>
        <div className="relative z-10 sectionPadding">
          {/* Header row: left heading + description, right billing toggle */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12">
            {/* Left: heading + description */}
            <div className="max-w-2xl">
              <motion.div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-15 border border-neutral-83"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.05}
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary-10 opacity-70 animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary-10" />
                </span>
                <p className="text-[11px] font-semibold tracking-wider text-neutral-99 uppercase">
                  Transparent pricing
                </p>
              </motion.div>

              <motion.h2
                id="packages-heading"
                className="heading text-white mt-5"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.15}
              >
                Maintenance{" "}
                <span className="font-Playfair-Display italic font-medium">
                  Plans
                </span>{" "}
                <span className="text-primary-10">That Fit</span>
              </motion.h2>

              <motion.p
                className="description text-neutral-88 mt-4 max-w-xl"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.25}
              >
                Choose the coverage your system needs. Switch monthly or yearly
                — cancel anytime.
              </motion.p>
            </div>

            {/* Right: billing toggle */}
            <motion.div
              className="flex flex-col items-start lg:items-end gap-3 shrink-0"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.35}
            >
              <div
                role="group"
                aria-label="Billing cycle"
                className="relative inline-flex items-center p-1 rounded-full bg-neutral-15 border border-neutral-83 backdrop-blur-sm"
              >
                {(["monthly", "yearly"] as BillingCycle[]).map((cycle) => {
                  const isActive = billing === cycle;
                  return (
                    <button
                      key={cycle}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setBilling(cycle)}
                      className="relative px-6 sm:px-7 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-10"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="billing-pill-dark"
                          className="absolute inset-0 rounded-full bg-gradient-primary-button shadow-chip"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}
                      <span
                        className={`relative capitalize ${
                          isActive ? "text-white" : "text-neutral-76"
                        }`}
                      >
                        {cycle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-neutral-76">
                Save <span className="text-primary-35 font-bold">2 months</span>{" "}
                with yearly billing
              </p>
            </motion.div>
          </div>

          {/* Package cards */}
          <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-start">
            {PACKAGES?.map((pkg, idx) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                billing={billing}
                currency={currency}
                index={idx}
                onSelect={() => handleChoosePackage(pkg)}
              />
            ))}
          </div>

          {/* Enterprise strip */}
          {/* <motion.div
            className="mt-10 sm:mt-12 rounded-[28px] border border-neutral-83 bg-neutral-15 backdrop-blur-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.35}
          >
            <div className="max-w-xl">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Need something custom?
              </h3>
              <p className="mt-1.5 text-sm text-neutral-76 leading-relaxed">
                Multi-server setups, compliance requirements, or a dedicated
                engineer on call — we'll scope a plan around your stack.
              </p>
            </div>
            <div className="shrink-0">
              <Link to="/contact">
                <motion.button
                  type="button"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-gradient-primary-button text-white font-semibold text-sm shadow-button hover:brightness-110 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-10"
                >
                  Talk to us about custom
                </motion.button>
              </Link>
            </div>
          </motion.div> */}
        </div>
      </Container>

      <ChoosePackageModal
        isModalOpen={isChooseModalOpen}
        setIsModalOpen={setIsChooseModalOpen}
        selectedPackage={selectedPackage}
        billing={billing}
        currency={currency}
      />
    </section>
  );
};

export default Packages;
