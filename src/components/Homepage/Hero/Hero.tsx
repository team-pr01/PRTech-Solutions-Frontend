import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import FeasibilityReviewFormModal from "../FeasibilityReviewFormModal/FeasibilityReviewFormModal";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Hero = () => {
  const [isFeasibilityReviewModalOpen, setIsFeasibilityReviewModalOpen] =
    useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = [
    IMAGES.vedicWisdomWebsite,
    IMAGES.brightTuitionCareWebsite,
    IMAGES.attributionBoosterWebsite,
    IMAGES.globalCryptoAllianceWebsite,
    IMAGES.vedicWisdomApp,
    IMAGES.brightTuitionCareApp,
    IMAGES.tenStageMatrixWebsite,
    IMAGES.logicalMediaWebsite,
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

  const badgeFloatAnimation = shouldReduceMotion
    ? undefined
    : {
        y: [0, -6, 0],
        transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };

  return (
    <div className="relative h-240 2xl:h-270">
      <motion.img
        src={IMAGES.heroBg}
        alt="hero-bg"
        className="w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Content */}
      <Container>
        <div className="absolute top-45 md:top-50 lg:top-55 2xl:top-61.5 left-1/2 -translate-x-1/2 text-center flex flex-col items-center w-full">
          <motion.img
            src={ICONS.heroRatings}
            alt="hero-bg"
            className="justify-self-center"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.05}
          />

          <motion.h1
            className="heading text-white text-center max-w-262 mx-auto mt-5"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.15}
          >
            Custom{" "}
            <span className="font-Playfair-Display italic font-medium">
              Digital Systems
            </span>{" "}
            Built Around Your Business, Not Templates
          </motion.h1>

          <div className="font-Inter font-medium flex justify-between w-full max-w-280 mx-auto mt-4 2xl:mt-6">
            <motion.div
              className="hidden w-fit md:relative mt-3"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.35}
            >
              <motion.div animate={badgeFloatAnimation}>
                <img
                  src={ICONS.cursorTop}
                  alt=""
                  className="absolute -right-3 -top-7"
                />
                <div className="bg-primary-10 rounded-xl border border-white px-3 py-2.5 text-white text-sm">
                  Agency
                </div>
              </motion.div>
            </motion.div>

            <motion.p
              className="description max-w-180 2xl:max-w-205 mx-auto"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.25}
            >
              We don't just develop websites or apps. We understand your users,
              your operations, and your growth gaps ,then build systems that
              actually drive leads, automate work, and scale your business.
            </motion.p>

            <motion.div
              className="w-fit hidden md:relative mt-19"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.4}
            >
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: [0, 6, 0],
                        transition: {
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
              >
                <img
                  src={ICONS.cursorTop}
                  alt=""
                  className="absolute -left-3 -top-7 rotate-280"
                />
                <div className="bg-white rounded-xl border border-primary-10 px-3 py-2.5 text-neutral-20 text-sm">
                  Expert
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-6 lg:mt-8 2xl:mt-10"
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            <Link to="/our-work" state={{ scrollTo: "all-projects" }}>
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
                  label="Explore Systems We've Built"
                  className="w-full md:w-fit"
                />
              </motion.div>
            </Link>

            <motion.div
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                onClick={() => setIsFeasibilityReviewModalOpen(true)}
                label="Get Your Project Feasibility Review"
              />
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Project- Marquee */}
      <motion.div
        className="absolute bottom-10 left-0 right-0 overflow-hidden"
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        custom={0.45}
      >
        <div className="marquee-track">
          <div className="marquee-content">
            {featuredProjects.map((project, index) => (
              <img
                key={index}
                src={project}
                alt={`Featured Project ${index + 1}`}
                className="relative w-100 h-70 rounded-2xl object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ))}
          </div>
        </div>
      </motion.div>

      <FeasibilityReviewFormModal
        isModalOpen={isFeasibilityReviewModalOpen}
        setIsModalOpen={setIsFeasibilityReviewModalOpen}
      />
    </div>
  );
};

export default Hero;