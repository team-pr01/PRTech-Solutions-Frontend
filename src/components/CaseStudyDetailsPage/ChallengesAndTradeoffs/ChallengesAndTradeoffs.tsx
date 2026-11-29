import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ChallengesAndTradeoffs = () => {
  const shouldReduceMotion = useReducedMotion();

  const tradeOffs = [
    "Admin verification to improve job quality",
    "Smarter matching logic (in progress)",
    "Faster application filtering",
    "AI-assisted recommendations (planned)",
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
    <div className="sectionPadding font-Manrope bg-neutral-72">
      <Container>
        <div>
          {/* Header */}
          <div className="text-center">
            <motion.div
              className="flex items-center justify-center gap-2"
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
              <p className="text-neutral-70 subHeading">
                Challenges & Tradeoffs
              </p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              The{" "}
              <span className="font-Playfair-Display italic font-medium">
                honest part
              </span>{" "}
              of marketplace <span className="text-primary-10">Growth</span>
            </motion.h2>
          </div>

          <div className="mt-17.5 grid grid-cols-2 gap-8">
            {/* Challenge card */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.1}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="p-6 bg-gradient-challenge-card border border-neutral-78 rounded-3xl flex flex-col gap-6 h-80.75"
            >
              <p className="text-neutral-80 text-sm font-medium uppercase">
                The challenge
              </p>
              <h4 className="text-neutral-65 text-[28px] font-semibold leading-8 capitalize">
                A meaningful share of jobs didn't reach completion —
                cancellations and drop-offs.
              </h4>
              <p className="text-neutral-86 text-sm leading-7">
                This is common in two-sided marketplaces. User intent is
                inconsistent, matching is never perfect, and external factors
                shape hiring decisions.
              </p>
            </motion.div>

            {/* Tradeoff card */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.22}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="p-6 bg-white border border-neutral-78 rounded-3xl flex flex-col gap-6 h-80.75"
            >
              <p className="text-neutral-80 text-sm font-medium uppercase">
                Our tradeoff
              </p>
              <h4 className="text-neutral-65 text-[28px] font-semibold leading-8 capitalize">
                We prioritized scalability, then layered quality controls on
                top.
              </h4>
              <div className="space-y-4">
                {tradeOffs?.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: shouldReduceMotion ? 0 : -10,
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : 0.28 + index * 0.07,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                    className="flex items-center gap-3"
                  >
                    <img src={ICONS.tickMarkBlue} alt="" className="size-6" />
                    <p className="text-neutral-86 text-sm leading-7">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ChallengesAndTradeoffs;