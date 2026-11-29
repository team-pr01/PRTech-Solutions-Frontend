import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const OurGuarantee = () => {
  const shouldReduceMotion = useReducedMotion();

  const guarantees = [
    "100% satisfaction guarantee",
    "Free revisions included",
    "Transparent communication",
    "No long-term lock-ins",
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
    <div className="bg-neutral-72 sectionPadding font-Manrope overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Header */}
          <div className="flex flex-col">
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
              <p className="text-neutral-70 font-medium uppercase">Zero risk</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5 max-w-220"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              Zero Risk , <span className="text-primary-10">Maximum</span>{" "}
              <span className="font-Playfair-Display italic font-medium">
                Confidence
              </span>
            </motion.h2>

            <motion.p
              className="description text-neutral-80 mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              Work with us without the worry.
            </motion.p>
          </div>

          <div className="flex flex-col">
            {guarantees?.map((item, index) => (
              <motion.div
                key={item}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={0.12 + index * 0.08}
                whileHover={shouldReduceMotion ? undefined : { x: 5 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="py-5 px-4 flex items-center gap-3 border-b border-primary-10/20 group"
              >
                <motion.img
                  src={ICONS.tickMarkGreen}
                  alt=""
                  className="size-6"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.12 }}
                />
                <span className="text-xl font-medium text-neutral-86">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OurGuarantee;
