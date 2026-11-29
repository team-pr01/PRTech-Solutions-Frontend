import Button from "../../Reusable/Button/Button";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import StartYourProjectModal from "../../Shared/StartYourProjectModal/StartYourProjectModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const LatestProjectsHeader = () => {
  const [isStartYourProjectModalOpen, setIsStartYourProjectModalOpen] =
    useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const fadeUpVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 22,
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
    <>
      <div className="flex flex-col xl:flex-row items-start 2xl:items-center justify-between">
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
              Latest Projects
            </p>
          </motion.div>

          <motion.h2
            className="text-neutral-70 heading mt-2.5 max-w-220"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.15}
          >
            We Design Solutions for each{" "}
            <span className="text-primary-10">Business’s</span>{" "}
            <span className="font-Playfair-Display italic font-medium">
              Actual Needs
            </span>{" "}
          </motion.h2>
        </div>

        <div className="mt-3 xl:mt-0">
          <motion.p
            className="description text-xs md:text-sm 2xl:text-base text-neutral-80 max-w-90 mb-6 leading-normal"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.22}
          >
            Each project below reflects a different challenge. From automating
            workflows to building scalable platforms and integrating intelligent
            systems.
          </motion.p>

          <motion.div
            className="w-fit"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.3}
          >
            <motion.div
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                onClick={() => setIsStartYourProjectModalOpen(true)}
                label="Make Yours"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <StartYourProjectModal
        isModalOpen={isStartYourProjectModalOpen}
        setIsModalOpen={setIsStartYourProjectModalOpen}
      />
    </>
  );
};

export default LatestProjectsHeader;