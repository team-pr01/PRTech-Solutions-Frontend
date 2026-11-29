import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Objectives = () => {
  const shouldReduceMotion = useReducedMotion();

  const objectives = [
    {
      title: "Build a scalable digital platform for tutor-guardian matching",
      icon: ICONS.digitalPlatform,
    },
    {
      title: "Increase registrations and job flow",
      icon: ICONS.userRegistration,
    },
    {
      title: "Reduce manual operational work",
      icon: ICONS.robotAssistant,
    },
    {
      title: "Create a structured hiring pipeline",
      icon: ICONS.hiringPipeline,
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
    <div className="relative h-fit font-Manrope overflow-x-auto bg-neutral-20">
      <motion.img
        src={IMAGES.objectiveBg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      <div className="relative z-10 py-12 md:py-18 2xl:py-25">
        <Container>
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
              <p className="text-white subHeading">Objectives</p>
            </motion.div>

            <motion.h2
              className="heading text-white text-center max-w-262 mx-auto mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              We Defined{" "}
              <span className="font-Playfair-Display italic font-medium">
                Success
              </span>{" "}
              <span className="text-primary-10">As</span>
            </motion.h2>

            <motion.p
              className="description text-base max-w-160 leading-7 mx-auto mt-4 2xl:mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              We defined success as a measurable shift: more registrations, less
              manual work, and a system that could grow without adding people at
              every stage.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 gap-10 mt-10">
            {objectives?.map((objective, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={0.1 + (index % 2) * 0.12}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="p-10 bg-primary-60 border border-neutral-76 rounded-[20px] backdrop:blur-[25px] relative overflow-hidden h-50 flex flex-col justify-between"
              >
                <motion.div
                  className="bg-primary-65/50 blur-[100px] rounded-full w-200 h-100 absolute "
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          opacity: [0.45, 0.75, 0.45],
                        }
                  }
                  transition={{
                    duration: 5 + index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <h4 className="text-white text-[28px] font-medium leading-11 mb-16 relative">
                  {objective?.title}
                </h4>

                <img
                  src={objective?.icon}
                  alt=""
                  className="size-30 absolute -bottom-5 right-10 rotate-[-10deg]"
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Objectives;