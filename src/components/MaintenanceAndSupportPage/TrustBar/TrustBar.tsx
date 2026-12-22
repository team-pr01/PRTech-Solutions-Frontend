import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import { clients } from "../../../data/clients.logo";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Metric {
  value: string;
  label: string;
}

const METRICS: Metric[] = [
  { value: "99.9%", label: "Uptime maintained" },
  { value: "< 2h", label: "Critical response" },
  { value: "1,200+", label: "Tickets resolved" },
  { value: "8+", label: "Years in custom code" },
];

const TrustBar = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: (delay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay, ease: EASE_OUT_EXPO },
    }),
  };

  return (
    <section
      aria-labelledby="trust-bar-heading"
      className="relative font-Manrope bg-white overflow-hidden"
    >
      {/* Soft top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-90 sm:w-160 lg:w-215 h-65 rounded-full bg-primary-40 blur-3xl opacity-60"
      />

      <Container>
        <div className="relative z-10 py-12 lg:py-16">
          {/* Header — mirrors LatestProjectsHeader layout */}
          <div className="flex flex-col xl:flex-row items-start 2xl:items-center justify-between gap-8 xl:gap-12">
            <div>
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
                <p className="text-neutral-70 font-medium uppercase">
                  Trusted by teams that ship
                </p>
              </motion.div>

              <motion.h2
                id="trust-bar-heading"
                className="text-neutral-70 heading mt-2.5 max-w-220"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.15}
              >
                Systems that stay{" "}
                <span className="text-primary-10">online</span>{" "}
                <span className="font-Playfair-Display italic font-medium">
                  patched, and fast
                </span>
              </motion.h2>
            </div>

            <div className="xl:max-w-90">
              <motion.p
                className="description text-xs md:text-sm 2xl:text-base text-neutral-80 mb-6 leading-normal"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.22}
              >
                We maintain custom-coded websites, apps, and servers for teams
                across e-commerce, education, fintech, and media — with the
                response times and uptime you'd expect from an in-house team.
              </motion.p>

              <motion.div
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-neutral-78 border border-primary-70"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.3}
              >
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className="w-3.5 h-3.5 text-primary-10"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs font-semibold text-neutral-65">
                  4.9/5
                </span>
                <span className="text-xs text-neutral-80">
                  from 60+ reviews
                </span>
              </motion.div>
            </div>
          </div>

          {/* Metric cards — highlighted proof points */}
          <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={0.35 + 0.06 * idx}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="group relative rounded-2xl border border-neutral-10 bg-neutral-72 p-5 sm:p-6 overflow-hidden hover:border-primary-65 hover:shadow-[0_16px_40px_-20px_rgba(6,160,237,0.35)] transition-all duration-300"
              >
                {/* Left accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-5 bottom-5 w-1 rounded-full bg-primary-10 group-hover:top-3 group-hover:bottom-3 transition-all duration-300"
                />

                {/* Subtle top-right glow on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary-40 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative pl-4">
                  <p className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-neutral-65 leading-none tracking-tight">
                    {metric.value}
                  </p>
                  <p className="mt-2.5 text-sm font-semibold text-neutral-70 leading-snug">
                    {metric.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Centered dual-row logo marquee */}
          {/* Centered dual-row logo marquee */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.45}
            className="relative mt-10 lg:mt-12"
          >
            <p className="text-center text-[11px] font-semibold tracking-wider text-neutral-73 uppercase mb-6">
              Systems we've built and maintain
            </p>

            <div className="relative space-y-3 sm:space-y-4">
              {/* Row 1 */}
              <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div
                  className="flex gap-4 w-max"
                  style={{
                    animation: "marquee-scroll 30s linear infinite",
                  }}
                >
                  {[...clients, ...clients, ...clients].map((logo, idx) => (
                    <div
                      key={`r1-${idx}`}
                      className="shrink-0 flex items-center justify-center px-5 py-3.5 rounded-2xl border border-neutral-10 bg-white transition-all duration-300 hover:border-primary-65"
                    >
                      <img
                        src={logo}
                        alt={`Client logo ${idx + 1}`}
                        className="h-7 sm:h-8 w-auto max-w-30 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Row 2 — reverse direction */}
              <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div
                  className="flex gap-4 w-max"
                  style={{
                    animation: "marquee-scroll 30s linear infinite",
                    animationDirection: "reverse",
                  }}
                >
                  {[...clients, ...clients, ...clients].map((logo, idx) => (
                    <div
                      key={`r2-${idx}`}
                      className="shrink-0 flex items-center justify-center px-5 py-3.5 rounded-2xl border border-neutral-10 bg-white transition-all duration-300 hover:border-primary-65"
                    >
                      <img
                        src={logo}
                        alt={`Client logo ${idx + 1}`}
                        className="h-7 sm:h-8 w-auto max-w-30 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default TrustBar;
