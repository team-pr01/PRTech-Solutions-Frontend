import { IMAGES } from "../../../assets";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";
import ComparisonTable from "./ComparisonTable";
import { handleScrollToServices } from "../../../helpers/handleScrollToServicesSection";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import StrategicConsultModal from "../../Shared/StrategicConsultModal/StrategicConsultModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Comparison = () => {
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

  return (
    <div className="relative font-medium overflow-hidden font-Manrope">
      <motion.img
        src={IMAGES.comparisonBg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      {/* Content */}
      <div className="relative z-10 py-12 md:py-18 2xl:py-25">
        <Container>
          {/* Header */}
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
            <p className="text-white subHeading">Comparison</p>
          </motion.div>

          <motion.h2
            className="text-white text-center heading max-w-262 mx-auto mt-2.5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.15}
          >
            Why{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-10">
              PRTech
            </span>{" "}
            <span>Beats the Alternatives</span>
          </motion.h2>

          <motion.p
            className="description text-white text-center max-w-205 mx-auto mt-2 2xl:mt-6"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.25}
          >
            Fast, flexible, and built for results everything you wish your last
            agency did right.
          </motion.p>

          {/* Comparison Table */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.2}
          >
            <ComparisonTable />
          </motion.div>

          <motion.div
            className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-8 2xl:mt-10"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.25}
          >
            <motion.div
              className="w-full md:w-fit"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                onClick={() => setIsStrategicConsultModalOpen(true)}
                label="Let's Get Started"
                className="w-full md:w-fit py-2"
              />
            </motion.div>

            <motion.div
              className="w-full md:w-fit"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                onClick={handleScrollToServices}
                variant="tertiary"
                label="See Our Services"
                className="w-full md:w-fit py-2"
              />
            </motion.div>
          </motion.div>
        </Container>
      </div>

      <StrategicConsultModal
        isModalOpen={isStrategicConsultModalOpen}
        setIsModalOpen={setIsStrategicConsultModalOpen}
        showServiceContext={false}
      />
    </div>
  );
};

export default Comparison;