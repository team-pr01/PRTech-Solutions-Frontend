import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import ContactInformation from "./ContactInformation";
import ContactUsForm from "./ContactUsForm";
import ScheduleCall from "./ScheduleCall";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ContactUsHero = () => {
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
    <div className="bg-neutral-20 py-7.5 relative font-Manrope">
      <motion.img
        src={IMAGES.contactUsHeroBg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />

      {/* Content */}
      <div className=" flex flex-col items-center gap-6 w-full z-10 mt-30 lg:mt-40">
        <Container>
          <div className="relative z-40">
            <motion.div
              className="bg-white w-fit mx-auto px-4 py-3 text-xs md:text-sm text-neutral-65 font-semibold flex items-center justify-center gap-2 rounded-3xl"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.05}
            >
              <motion.img
                src={ICONS.polygon}
                alt=""
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.15, 1], rotate: [0, 90, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              Get In Touch{" "}
              <motion.img
                src={ICONS.polygon}
                alt=""
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.15, 1], rotate: [0, -90, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            <motion.h1
              className="text-white text-center heading max-w-230 mx-auto mt-4"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.15}
            >
              Let's{" "}
              <span className="font-Playfair-Display italic font-medium">
                Build Something
              </span>{" "}
              That Actually Works
            </motion.h1>

            <motion.p
              className="description text-white text-center max-w-205 mx-auto mt-4 2xl:mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.25}
            >
              Whether you have a clear idea or just know something needs to
              improve ,we'll help you figure out the right system for your
              business.
            </motion.p>

            {/* Contact Details Cards Grid */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.35}
            >
              <ContactInformation />
            </motion.div>
          </div>

          <motion.div
            className="flex flex-col lg:flex-row gap-6 lg:gap-10 mt-16 lg:mt-25 relative z-50"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={0.2}
          >
            <ContactUsForm />
            <ScheduleCall />
          </motion.div>
        </Container>
      </div>
    </div>
  );
};

export default ContactUsHero;