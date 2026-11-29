/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ICONS } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import StatCard from "./StatCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StatItem {
  label: string;
  value: number;
  valuePrefix: string;
}

interface AnimatedStatCardProps {
  stat: StatItem;
  index: number;
  isInView: boolean;
  shouldReduceMotion: boolean | null;
}

const AnimatedStatCard = ({
  stat,
  index,
  isInView,
  shouldReduceMotion,
}: AnimatedStatCardProps) => {
  const [displayValue, setDisplayValue] = useState<number>(
    shouldReduceMotion ? stat.value : 0
  );

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplayValue(stat.value);
      return;
    }

    const controls = animate(0, stat.value, {
      duration: 1.8,
      delay: index * 0.12,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setDisplayValue((prev) => (prev === rounded ? prev : rounded));
      },
    });

    return () => controls.stop();
  }, [isInView, stat.value, index, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: shouldReduceMotion ? 0 : 24 }
      }
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: EASE_OUT_EXPO,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
    >
      <StatCard stat={{ ...stat, value: displayValue }} />
    </motion.div>
  );
};

const AboutUs = () => {
  const shouldReduceMotion = useReducedMotion();
  const statsRef = useRef<HTMLDivElement>(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.25 });

  const stats: StatItem[] = [
    {
      label: "Custom Systems Delivered",
      value: 45,
      valuePrefix: "+",
    },
    {
      label: "Client Retention",
      value: 90,
      valuePrefix: "%",
    },
    {
      label: "Happy Clients",
      value: 100,
      valuePrefix: "+",
    },
    {
      label: "Experience",
      value: 5,
      valuePrefix: "+",
    },
  ];

  const chipClass =
    "bg-primary-10 rounded-xl shadow-chip px-2 lg:px-5 py-2 text-xs 2xl:text-base text-white font-Manrope font-medium w-fit";

  return (
    <Container>
      <div className="py-12 2xl:py-24">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="hidden md:flex">
            <div>
              <motion.div
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 0.85,
                  y: shouldReduceMotion ? 0 : 16,
                }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.08, y: -4 }
                  }
                >
                  <div className={`${chipClass} rotate-15`}>Web Design</div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 0.85,
                  y: shouldReduceMotion ? 0 : 16,
                }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.08, y: -4 }
                  }
                >
                  <div className={`${chipClass} -rotate-30 mt-20`}>
                    UI/UX Design
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="hidden lg:block">
              <motion.img
                src={ICONS.cursorWindow}
                alt=""
                className="size-7.5"
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -5, 0], x: [0, 3, 0] }
                }
                transition={{
                  opacity: { duration: 0.5, delay: 0.2 },
                  scale: { duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO },
                  y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                  x: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                }}
              />
              <motion.img
                src={ICONS.cursorBlue}
                alt=""
                className="size-7.5 mt-16"
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, 5, 0], x: [0, -3, 0] }
                }
                transition={{
                  opacity: { duration: 0.5, delay: 0.35 },
                  scale: { duration: 0.5, delay: 0.35, ease: EASE_OUT_EXPO },
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  x: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                }}
              />
            </div>
          </div>

          {/* Description */}
          <motion.p
            className="text-neutral-30 text-center font-Manrope text-2xl 2xl:text-[40px] font-semibold leading-normal max-w-130 lg:max-w-160 2xl:max-w-225 mx-auto mt-5"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          >
            We’re{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-10">
              PRTeach Solutions
            </span>{" "}
            — a team building{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-10">
              AI-powered
            </span>{" "}
            systems that automate workflows, improve decision-making, and{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-10">
              help businesses
            </span>{" "}
            operate smarter and scale faster.
          </motion.p>

          {/* Right Side */}
          <div className="hidden md:flex mt-10">
            <div className="hidden lg:block">
              <motion.img
                src={ICONS.penTool}
                alt=""
                className="size-7.5"
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -5, 0], rotate: [0, -6, 0] }
                }
                transition={{
                  opacity: { duration: 0.5, delay: 0.25 },
                  scale: { duration: 0.5, delay: 0.25, ease: EASE_OUT_EXPO },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
              />
              <motion.img
                src={ICONS.cursorBlue}
                alt=""
                className="size-7.5 mt-10"
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, 5, 0], x: [0, 3, 0] }
                }
                transition={{
                  opacity: { duration: 0.5, delay: 0.4 },
                  scale: { duration: 0.5, delay: 0.4, ease: EASE_OUT_EXPO },
                  y: { duration: 4.4, repeat: Infinity, ease: "easeInOut" },
                  x: { duration: 4.4, repeat: Infinity, ease: "easeInOut" },
                }}
              />
            </div>

            <div>
              <motion.div
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 0.85,
                  y: shouldReduceMotion ? 0 : 16,
                }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT_EXPO }}
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{
                    duration: 4.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.08, y: -4 }
                  }
                >
                  <div className={`${chipClass} -rotate-30`}>
                    AI Development
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{
                  opacity: 0,
                  scale: shouldReduceMotion ? 1 : 0.85,
                  y: shouldReduceMotion ? 0 : 16,
                }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{
                    duration: 4.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={
                    shouldReduceMotion ? undefined : { scale: 1.08, y: -4 }
                  }
                >
                  <div className={`${chipClass} rotate-45 mt-24`}>
                    Social Media
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-7.5 mt-10 md:mt-15"
        >
          {stats.map((stat, index) => (
            <AnimatedStatCard
              key={index}
              stat={stat}
              index={index}
              isInView={isStatsInView}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default AboutUs;