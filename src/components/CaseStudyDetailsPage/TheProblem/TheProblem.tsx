import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TheProblem = () => {
  const shouldReduceMotion = useReducedMotion();

  const problems = [
    "Slow and manual tutor matching process",
    "Lack of transparency and accountability",
    "Lack of automation and efficiency",
    "Limited scalability and growth potential",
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
    <div className="sectionPadding font-Manrope bg-white">
      <Container>
        <div className="flex flex-col xl:flex-row items-center justify-between gap-10">
          {/* Left side */}
          <div className="w-1/2">
            <motion.div
              className="flex items-center gap-2"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.05}
            >
              <div className="size-4 rounded-full border-2 border-warning-10 flex items-center justify-center">
                <motion.div
                  className="size-1.5 rounded-full bg-warning-10"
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
              <p className="text-neutral-70 subHeading">The Problem</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 text-3xl md:text-[40px] lg:text-[40px] font-semibold leading-6 md:leading-9 lg:leading-12 mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              BTC operated entirely offline, relying on{" "}
              <span className="text-warning-15">Manual coordination</span>{" "}
              <span className="font-Playfair-Display italic font-medium">
                Between
              </span>{" "}
              <span>tutors and guardians.</span>{" "}
            </motion.h2>

            <motion.p
              className="description text-neutral-80 mt-4"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              BTC relied on manual coordination between tutors and guardians —
              calls, paperwork, and spreadsheets. The process was slow and
              error-prone, limiting growth.
            </motion.p>

            <div className="flex flex-col gap-4 mt-12">
              {problems?.map((problem, index) => (
                <motion.div
                  key={index}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={0.26 + index * 0.08}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="bg-warning-20 rounded-xl p-3 relative flex items-center gap-3 overflow-hidden"
                >
                  <div className="bg-warning-15 w-0.5 h-1/2 absolute left-0 top-1/2 -translate-y-1/2" />
                  <div className="bg-warning-15 flex items-center justify-center size-10 rounded-lg z-10">
                    <img src={ICONS.tickMarkWhite} alt="" className="w-5" />
                  </div>
                  <p className="text-neutral-30 font-medium z-10">{problem}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right side */}
          <motion.div
            className="relative w-1/2"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 28,
              scale: shouldReduceMotion ? 1 : 0.97,
            }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT_EXPO }}
          >
            <img src={IMAGES.btcProblem} alt="" className="rounded-3xl" />
            <motion.div
              className="p-4 rounded-xl bg-white absolute bottom-6 left-6"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.35, ease: EASE_OUT_EXPO }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            >
              <p className="text-neutral-80 text-xs font-medium">
                The bottom line
              </p>

              <div className="space-y-2 mt-2">
                <div className="flex items-center gap-2">
                  <div className="size-1.5 bg-neutral-30 rounded-full" />
                  <p className="text-neutral-30 font-medium text-sm">
                    Only ~300 registrations per year
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-1.5 bg-neutral-30 rounded-full" />
                  <p className="text-neutral-30 font-medium text-sm">
                    Only ~300 registrations per year
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="size-1.5 bg-neutral-30 rounded-full" />
                  <p className="text-neutral-30 font-medium text-sm">
                    Only ~300 registrations per year
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default TheProblem;