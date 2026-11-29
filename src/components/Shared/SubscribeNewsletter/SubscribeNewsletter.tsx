import { motion, useReducedMotion, type Variants } from "framer-motion";
import { IMAGES } from "../../../assets";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SubscribeNewsletter = () => {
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
    <div
      className={`bg-gradient-our-work-hero-bg  relative h-140 font-medium overflow-hidden font-Manrope`}
    >
      <motion.img
        src={IMAGES.blogsHeroImg}
        alt=""
        className="w-full h-full absolute"
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      />

      <div className="absolute inset-0 flex items-center justify-center text-center">
        <Container>
          <div className={`flex flex-col items-center justify-center`}>
            <motion.h2
              className={`text-white text-3xl md:text-[40px] lg:text-[48px] font-semibold leading-9 md:leading-12 lg:leading-12 max-w-230`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={0.08}
            >
              Stay Ahead of What's Next
            </motion.h2>

            <motion.p
              className={`text-white description max-w-150 mt-4 xl:mt-6`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={0.18}
            >
              Get thoughtfully curated insights on technology, design, product
              development, and digital innovation delivered directly to your
              inbox.
            </motion.p>

            <motion.div
              className={`flex flex-col md:flex-row justify-center w-full gap-6 mt-6`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={0.28}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full md:w-1/2 xl:w-1/3 py-1.5 lg:py-2 px-4 rounded-[30px] text-white placeholder:text-neutral-40/50 border border-neutral-50 focus:outline-none focus:border-primary-10 transition duration-300"
              />
              <motion.div
                className="w-full md:w-fit"
                whileHover={
                  shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Button
                  label="Subscribe to Newsletter"
                  variant={"secondary"}
                  className="w-full md:w-fit"
                />
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default SubscribeNewsletter;
