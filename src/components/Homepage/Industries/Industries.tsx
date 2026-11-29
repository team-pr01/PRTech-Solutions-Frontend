import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { IMAGES } from "../../../assets";
import { INDUSTRIES } from "../../../data/industries.data";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";
import { FaCheckCircle } from "react-icons/fa";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Industries = () => {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const industryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let animationFrameId: number | null = null;

    const updateActiveIndustry = () => {
      const focalY = window.innerHeight * 0.42;
      let closestIndex = 0;
      let closestDistance = Infinity;

      industryRefs.current.forEach((ref, idx) => {
        if (!ref) return;
        const rect = ref.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distance = Math.abs(itemCenter - focalY);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = idx;
        }
      });

      setActiveIndustry((prev) => (prev === closestIndex ? prev : closestIndex));
      animationFrameId = null;
    };

    const handleScroll = () => {
      if (animationFrameId !== null) return;
      animationFrameId = window.requestAnimationFrame(updateActiveIndustry);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateActiveIndustry();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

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
    <div className="sectionPadding font-Manrope bg-white">
      <Container>
        <div>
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
              <p className="text-neutral-70 subHeading">INDUSTRIES</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.15}
            >
              Who{" "}
              <span className="font-Playfair-Display italic font-medium">
                We
              </span>{" "}
              <span className="text-primary-10">Work With</span>{" "}
            </motion.h2>

            <motion.p
              className="description text-neutral-80 max-w-179 mx-auto my-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.25}
            >
              We partner with businesses that need more than just a website —
              they need systems that drive growth, automate operations, and
              scale efficiently.
            </motion.p>
          </div>

          <div className="mt-18 flex flex-col xl:flex-row justify-between gap-12 relative">
            {/* Left Side - Sticky Dynamic Image with Seamless Crossfade */}
            <motion.div
              className="w-full xl:w-[50%] block xl:sticky top-40 self-start h-100 rounded-2xl overflow-hidden relative"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            >
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={activeIndustry}
                  initial={{
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 1.04,
                  }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden"
                >
                  <img
                    src={
                      INDUSTRIES[activeIndustry]?.image || IMAGES.dummyIndustry
                    }
                    alt={INDUSTRIES[activeIndustry]?.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Optional: Overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent rounded-2xl pointer-events-none z-10"></div>
            </motion.div>

            {/* Right Side - Full-Section Scrollable Industries */}
            <div className="w-full xl:w-[50%] pr-4 pt-1">
              <div className="flex flex-col gap-13">
                {INDUSTRIES?.map((industry, idx) => {
                  const isActive = activeIndustry === idx;
                  return (
                    <motion.div
                      key={idx}
                      ref={(el) => {
                        industryRefs.current[idx] = el;
                      }}
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                      className={`flex gap-6 group transition-all duration-300 ${
                        isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="relative bg-gray-200 w-0.5 shrink-0">
                        {isActive && (
                          <motion.div
                            layoutId="activeIndustryIndicator"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                            className="bg-gradient-industry-line bg-primary-10 absolute inset-0 w-full h-full"
                          />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div
                            className={`bg-primary-10 border border-neutral-90 shadow-industry-icon p-3 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                              isActive
                                ? "scale-110 shadow-lg"
                                : "group-hover:scale-105"
                            }`}
                          >
                            <img
                              src={industry?.icon}
                              alt=""
                              className="size-7"
                            />
                          </div>
                          <h3
                            className={`text-2xl font-medium leading-7 transition-all duration-300 ${
                              isActive
                                ? "text-primary-10"
                                : "text-neutral-65 group-hover:text-primary-10"
                            }`}
                          >
                            {industry?.title}
                          </h3>
                        </div>

                        <p className="text-neutral-80 mt-4 mb-4 leading-relaxed">
                          {industry?.description}
                        </p>

                        {/* Pointers */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                          {industry?.pointers?.map((pointer, pIdx) => (
                            <div
                              key={pIdx}
                              className="flex items-center gap-2"
                            >
                              <FaCheckCircle
                                className={`text-sm shrink-0 transition-all duration-300 ${
                                  isActive
                                    ? "text-primary-10"
                                    : "text-primary-10/70"
                                }`}
                              />
                              <span
                                className={`text-sm transition-all duration-300 ${
                                  isActive
                                    ? "text-neutral-70 font-medium"
                                    : "text-neutral-70/80"
                                }`}
                              >
                                {pointer}
                              </span>
                            </div>
                          ))}
                        </div>

                        <Link to={"/contact-us"} className="inline-block w-fit">
                          <motion.div
                            whileHover={
                              shouldReduceMotion
                                ? undefined
                                : { y: -2, scale: 1.02 }
                            }
                            whileTap={
                              shouldReduceMotion ? undefined : { scale: 0.98 }
                            }
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 25,
                            }}
                          >
                            <Button
                              variant="outlinePrimary"
                              label="Learn More"
                            />
                          </motion.div>
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Industries;