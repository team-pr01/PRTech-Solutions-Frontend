import { motion, useReducedMotion, type Variants } from "framer-motion";
import { IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const OurApproach = () => {
  const shouldReduceMotion = useReducedMotion();

  const ourApproach = [
    {
      id: 1,
      title: "Discovery",
      description:
        "Mapped the entire offline workflow from job posting through tutor matching to hiring and identified every bottleneck in manual coordination and tracking.",
    },
    {
      id: 2,
      title: "Strategy",
      description:
        "Designed a two-sided marketplace connecting guardians and tutors, introduced a structured hiring pipeline, and planned an admin verification layer to protect quality.",
    },
    {
      id: 3,
      title: "Execution",
      description:
        "Shipped dashboards with a full job lifecycle — Posted → Verified → Live → Applied → Shortlisted → Demo → Hired — plus automated notifications and invoices.",
    },
    {
      id: 4,
      title: "Optimization",
      description:
        "Reduced manual dependency across operations, streamlined application tracking, and tightened communication loops between guardians and tutors.",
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
    <div className="sectionPadding font-Manrope bg-gradient-our-approach">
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
              <p className="text-neutral-70 subHeading">Our Approach</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              We{" "}
              <span className="font-Playfair-Display italic font-medium">
                Approached
              </span>{" "}
              this in <span className="text-primary-10">4 phases</span>
            </motion.h2>

            <motion.p
              className="description text-neutral-80 mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              From Manual Workflow to Structured Platform
            </motion.p>
          </div>

          <div className="mt-18 flex flex-col xl:flex-row justify-between gap-12">
            {/* Left Side */}
            <motion.img
              src={IMAGES.ourApproach}
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 28,
                scale: shouldReduceMotion ? 1 : 0.97,
              }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            />

            {/* Right Side */}
            <div className="flex flex-col">
              {ourApproach?.map((item, index) => (
                <motion.div
                  key={item?.id}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={0.1 + index * 0.1}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                >
                  <div className="w-full flex items-center justify-between px-4 py-5 hover:bg-white hover:border-y border-primary-70 transition duration-300">
                    {/* Left Side */}
                    <div className="space-y-8 w-65 shrink-0">
                      <div className="px-4 py-1.5 rounded-3xl bg-primary-40 text-primary-10 font-semibold text-sm text-center w-fit">
                        Step 0{item?.id}
                      </div>
                      <h3 className="text-neutral-65 text-[32px] font-semibold">
                        {item?.title}
                      </h3>
                    </div>

                    {/* Right Side */}
                    <p className="text-neutral-86 font-medium leading-6 flex-1">
                      {item?.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OurApproach;