import { Link } from "react-router-dom";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import FeaturedCaseStudyCard from "./FeaturedCaseStudyCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FeaturedCaseStudies = () => {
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
    <div className="font-Manrope sectionPadding">
      <Container>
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
              <p className="text-neutral-70 font-medium uppercase text-sm md:text-base">
                Featured Case Studies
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
              Our Clients{" "}
              <span className="text-primary-10 font-Playfair-Display italic">
                Success Stories
              </span>{" "}
            </motion.h2>
          </div>

          <div className="mt-3 xl:mt-0">
            <motion.p
              className="description text-sm 2xl:text-base text-neutral-80 max-w-90 leading-normal"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              Real projects, real impact. See how we've helped businesses
              transform their operations.
            </motion.p>
            {/* <Link to={"/our-work"}>
            <Button label="View All Projects" />
          </Link> */}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-10 lg:mt-16">
          {[0, 1, 2, 3].map((idx) => (
            <motion.div
              key={idx}
              className="grid"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : (idx % 2) * 0.12,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            >
              <FeaturedCaseStudyCard />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex justify-center mt-8 xl:mt-12 2xl:mt-16"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0.2}
        >
          <Link to={"/case-studies"}>
            <motion.div
              className="w-full md:w-fit"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Button
                label="View all case studies"
                className="w-full md:w-fit py-2"
              />
            </motion.div>
          </Link>
        </motion.div>
      </Container>
    </div>
  );
};

export default FeaturedCaseStudies;
