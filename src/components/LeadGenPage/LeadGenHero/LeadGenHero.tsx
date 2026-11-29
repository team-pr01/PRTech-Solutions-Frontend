import { Link } from "react-router-dom";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import DownloadResourceForm from "./DownloadResourceForm/DownloadResourceForm";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const LeadGenHero = () => {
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
    <div className="relative">
      {/* Background Image - Changed to min-h so it grows if content is taller */}
      <motion.img
        src={IMAGES.leadGenHeroBg}
        alt="hero-bg"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />

      {/* Content - Using standard padding instead of absolute positioning */}
      <Container>
        <div className="relative z-10 flex flex-col lg:flex-row gap-12 pt-40 md:pt-48 lg:pt-55 pb-20">
          {/* Left Side Content */}
          <div className="flex flex-col w-full lg:w-1/2">
            <motion.div
              className="bg-white flex items-center gap-2 rounded-3xl px-4 py-1.5 lg:py-3 w-fit"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.05}
            >
              <motion.img
                src={ICONS.gift}
                alt=""
                className="size-5"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { rotate: [0, -8, 8, -4, 0] }
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
              />
              <span className="text-neutral-65 font-Manrope font-semibold text-xs md:text-sm">
                Free Resource
              </span>
            </motion.div>

            <motion.h1
              className="font-Manrope text-3xl md:text-[40px] lg:text-[48px] font-semibold leading-9 md:leading-12 lg:leading-14 text-white mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.14}
            >
              Get the Exact System We Use to{" "}
              <span className="font-Playfair-Display italic font-medium">
                Build & Scale
              </span>{" "}
              High-Performing Products
            </motion.h1>

            <motion.p
              className="description mt-3 lg:mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.22}
            >
              Download this resource to understand how we approach building
              scalable systems, optimizing workflows, and driving real business
              growth.
            </motion.p>

            <motion.div
              className="flex flex-col gap-4 md:gap-6 mt-6 lg:mt-8"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.3}
            >
              <Link to="/contact-us" className="w-full md:w-fit">
                <motion.div
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Button label="Book Your Free Strategy Call" className="w-full md:w-fit" />
                </motion.div>
              </Link>

              <Link to="/our-work" className="w-full md:w-fit">
                <motion.div
                  className="w-full md:w-fit"
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Button
                    variant="tertiary"
                    label="Get Free Website & SEO Audit"
                    className="w-full md:w-fit"
                  />
                </motion.div>
              </Link>
            </motion.div>
          </div>

          {/* Right Side Form */}
          <motion.div
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 28,
              scale: shouldReduceMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            <DownloadResourceForm />
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default LeadGenHero;