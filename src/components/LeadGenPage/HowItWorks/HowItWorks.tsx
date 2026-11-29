import {
  FaPhone,
  FaMapMarkedAlt,
  FaLaptopCode,
  FaRocket,
} from "react-icons/fa";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HowItWorks = () => {
  const shouldReduceMotion = useReducedMotion();

  const processSteps = [
    {
      title: "Discovery Call",
      description: "We understand your business, goals, and challenges",
      icon: FaPhone,
    },
    {
      title: "Strategy & Planning",
      description: "We create a clear roadmap tailored to your needs",
      icon: FaMapMarkedAlt,
    },
    {
      title: "Development & Execution",
      description: "We build fast, test thoroughly, and iterate",
      icon: FaLaptopCode,
    },
    {
      title: "Launch & Scale",
      description: "We deploy, optimize, and support your growth",
      icon: FaRocket,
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
    <div id="services" className="relative overflow-x-auto bg-neutral-20">
      <motion.img
        src={IMAGES.howItWorksBg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      <div className="relative z-10 py-12 md:py-18 2xl:py-25 font-Manrope">
        <Container>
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
              <p className="text-white subHeading">How it works</p>
            </motion.div>

            <motion.h2
              className="heading text-white text-center max-w-262 mx-auto mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              A Simple, Deliberate{" "}
              <span className="font-Playfair-Display italic font-medium">
                Process
              </span>{" "}
            </motion.h2>

            <motion.p
              className="description mt-4 2xl:mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              Four clear steps from first conversation to live, scaling system —
              no ambiguity, no surprises.
            </motion.p>
          </div>

          {/* Contents */}
          <motion.div
            className="mt-16 w-full rounded-3xl border-2 border-neutral-10/40 bg-neutral-60 backdrop-blur-[20px] 
             flex flex-col sm:flex-row overflow-hidden"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.2}
          >
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { backgroundColor: "rgba(255, 255, 255, 0.04)" }
                  }
                  transition={{ duration: 0.25 }}
                  className={`flex-1 min-w-0 p-5
          ${
            index !== processSteps.length - 1
              ? "border-b-2 sm:border-b-0 sm:border-r-2 border-neutral-10/40"
              : ""
          }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: shouldReduceMotion ? 0 : 0.15 + index * 0.1,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  >
                    <div
                      className="bg-gradient-about-us-strip p-4 flex items-center justify-center text-white 
                          text-lg sm:text-xl rounded-[14px] w-fit"
                    >
                      <Icon />
                    </div>
                    <h4 className="text-white font-medium text-lg sm:text-xl mt-6 sm:mt-12 lg:mt-22">
                      {step.title}
                    </h4>
                    <p className="text-sm text-neutral-10 mt-3">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </div>
    </div>
  );
};

export default HowItWorks;
