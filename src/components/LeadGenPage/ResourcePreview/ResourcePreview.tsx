import { useState, useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ResourcePreview = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  const whatYouWillLearn = [
    {
      id: 1,
      text: "How to structure your system for scalability",
    },
    {
      id: 2,
      text: "How to reduce manual work using automation",
    },
    {
      id: 3,
      text: "Key mistakes businesses make while building products",
    },
    {
      id: 4,
      text: "A clear approach to building systems that actually perform",
    },
    {
      id: 5,
      text: "What to do if you're not sure where to start",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isInView || isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % whatYouWillLearn.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [isInView, isPaused, whatYouWillLearn.length]);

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
      ref={sectionRef}
      className="bg-gradient-latest-project-bg sectionPadding font-Manrope"
    >
      <Container>
        <div className="flex flex-col lg:flex-row gap-10 2xl:gap-20 items-center">
          {/* Left Side Content */}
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
              <p className="text-neutral-70 subHeading uppercase tracking-wider">
                Resource Preview
              </p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2 lg:mt-4"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              What You’ll{" "}
              <span className="font-Playfair-Display italic font-medium text-primary-10">
                Learn
              </span>
            </motion.h2>

            <motion.p
              className="description text-neutral-80 mt-3 lg:mt-4"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              A practical, no-fluff breakdown of the frameworks and systems that
              actually move the needle.
            </motion.p>

            {/* Tabs */}
            <div
              className="mt-8 lg:mt-10 flex flex-col gap-3"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {whatYouWillLearn.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <motion.div
                    key={item.id}
                    variants={fadeUpVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    custom={0.12 + index * 0.08}
                  >
                    <motion.div
                      onClick={() => setActiveIndex(index)}
                      className={`relative p-4 rounded-xl flex items-center gap-4 cursor-pointer border transition-colors duration-300 ${
                        isActive
                          ? "bg-primary-30 border-primary-10/30"
                          : "bg-neutral-96 border-neutral-91 hover:bg-white"
                      }`}
                      animate={{
                        scale: shouldReduceMotion ? 1 : isActive ? 1 : 0.98,
                        opacity: isActive ? 1 : 0.72,
                      }}
                      whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    >
                      <motion.img
                        src={ICONS.arrowRightUpBlue}
                        alt=""
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                                rotate: isActive ? 0 : -15,
                                scale: isActive ? 1.1 : 1,
                              }
                        }
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      />
                      <span
                        className={`text-sm md:text-base font-medium transition-colors duration-300 ${
                          isActive ? "text-neutral-20" : "text-neutral-70"
                        }`}
                      >
                        {item.text}
                      </span>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Side Image & Button */}
          <div className="flex flex-col items-center lg:items-end gap-6 w-full">
            <motion.div
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 28,
                scale: shouldReduceMotion ? 1 : 0.97,
              }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT_EXPO }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="relative w-full max-w-100 aspect-3/4 rounded-2xl overflow-hidden shadow-2xl border border-primary-10"
            >
              <img
                src={IMAGES.dummyPlaybook}
                alt="Playbook Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
            </motion.div>

            <motion.div
              className="w-full max-w-100"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.28}
            >
              <motion.div
                whileHover={
                  shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Button
                  label="Free Download"
                  icon={ICONS.downloadBlue}
                  className="w-full flex items-center justify-center py-3"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ResourcePreview;