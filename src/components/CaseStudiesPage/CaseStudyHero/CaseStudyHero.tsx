import { Link } from "react-router-dom";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CaseStudyHero = () => {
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
    <div className="relative h-160">
      <motion.img
        src={IMAGES.caseStudiesHeroImg}
        alt="hero-bg"
        className="w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />

      {/* Content */}
      <Container>
        <div className="absolute top-45 md:top-50 lg:top-55 2xl:top-61.5 left-1/2 -translate-x-1/2 text-center flex flex-col items-center w-full">
          <motion.div
            className="bg-white rounded-3xl px-4 py-1 text-xs md:text-sm font-semibold leading-6 flex items-center justify-center gap-2"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            <img src={ICONS.project} alt="" className="size-5" />
            <span className="text-neutral-65">
              Our{" "}
              <span className="text-primary-10 font-Playfair-Display">
                Best
              </span>{" "}
              Case Studies
            </span>
            {/* <button onClick={handleScrollToTestimonial} className="text-primary-10 underline">See Reviews ↓</button> */}
          </motion.div>

          <motion.h1
            className="heading text-white text-center max-w-262 mx-auto mt-5"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.15}
          >
            Real{" "}
            <span className="font-Playfair-Display italic font-medium">
              Work
            </span>{" "}
            Real{" "}
            <span className="font-Playfair-Display italic font-medium">
              Results
            </span>
          </motion.h1>

          <motion.p
            className="description max-w-180 2xl:max-w-205 mx-auto"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.25}
          >
            A look at how we’ve helped businesses build, automate, and scale
            systems that actually work in the real world. Every project starts
            with a problem. Here’s how we solved them.
          </motion.p>

          <motion.div
            className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-6 lg:mt-8 2xl:mt-10"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            <motion.div
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button label="Explore Case Studies" />
            </motion.div>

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
                  label="Discuss Your Project"
                  className="w-full md:w-fit"
                />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default CaseStudyHero;