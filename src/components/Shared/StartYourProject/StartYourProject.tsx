import { Link } from "react-router-dom";
import { IMAGES } from "../../../assets";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import StartYourProjectModal from "../StartYourProjectModal/StartYourProjectModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const StartYourProject = () => {
  const [isStartYourProjectModalOpen, setIsStartYourProjectModalOpen] =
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

  return (
    <div className="font-Manrope relative h-120 md:h-120 lg:h-140 bg-gradient-start-project">
      <Container>
        <div className="absolute top-1/2 -translate-y-1/2 md:-translate-y-1/2 z-10">
          <motion.h2
            className={`text-white text-3xl md:text-[40px] lg:text-[48px] font-semibold leading-9 md:leading-12 max-w-100`}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.05}
          >
            Have <span className="text-primary-10">Something</span> Similar in
            Mind?
          </motion.h2>

          <motion.p
            className="text-white description mt-4 2xl:mt-6 max-w-160"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.15}
          >
            Every project starts with understanding your business, not just
            requirements. Let’s figure out what the right system looks like for
            you.
          </motion.p>

          <motion.div
            className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mt-6 pr-5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.25}
          >
            <Link to="/contact-us">
              <motion.div
                className="w-full md:w-fit"
                whileHover={
                  shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Button
                  variant="secondary"
                  label="Get Your Plan"
                  className="w-full md:w-fit"
                />
              </motion.div>
            </Link>

            <motion.div
              className="w-full md:w-fit"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                onClick={() => setIsStartYourProjectModalOpen(true)}
                variant="tertiary"
                label="Discuss Project"
                className="w-full md:w-fit"
              />
            </motion.div>
          </motion.div>
        </div>

        <motion.img
          src={IMAGES.startYourProject}
          alt=""
          className="absolute bottom-0 right-0 w-full lg:w-1/2 h-fit lg:h-full hidden md:hidden lg:block"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
            scale: shouldReduceMotion ? 1 : 0.97,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EASE_OUT_EXPO }}
        />

        <motion.div
          className="size-100 rounded-full bg-primary-10/70 blur-[200px] absolute top-0 bottom-0"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.55, 0.85, 0.55],
                  scale: [0.95, 1.08, 0.95],
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </Container>

      <StartYourProjectModal
        isModalOpen={isStartYourProjectModalOpen}
        setIsModalOpen={setIsStartYourProjectModalOpen}
      />
    </div>
  );
};

export default StartYourProject;