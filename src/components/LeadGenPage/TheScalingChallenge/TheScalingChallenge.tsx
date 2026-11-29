/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import ChallengeStatCard from "./ChallengeStatCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ChallengeStatItem {
  value: string;
  suffix: string;
  description: string;
}

const AnimatedChallengeStatCard = ({
  stat,
  index,
  isInView,
  shouldReduceMotion,
}: {
  stat: ChallengeStatItem;
  index: number;
  isInView: boolean;
  shouldReduceMotion: boolean | null;
}) => {
  const targetValue = Number(stat.value);
  const [displayValue, setDisplayValue] = useState<number>(
    shouldReduceMotion ? targetValue : 0
  );

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplayValue(targetValue);
      return;
    }

    const controls = animate(0, targetValue, {
      duration: 1.6,
      delay: index * 0.12,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setDisplayValue((prev) => (prev === rounded ? prev : rounded));
      },
    });

    return () => controls.stop();
  }, [isInView, targetValue, index, shouldReduceMotion]);

  return (
    <motion.div
      className="grid"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: shouldReduceMotion ? 0 : 24 }
      }
      transition={{
        duration: 0.65,
        delay: index * 0.12,
        ease: EASE_OUT_EXPO,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
    >
      <ChallengeStatCard stat={{ ...stat, value: String(displayValue) }} />
    </motion.div>
  );
};

const TheScalingChallenge = () => {
  const shouldReduceMotion = useReducedMotion();
  const statsRef = useRef<HTMLDivElement>(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.25 });

  const stats: ChallengeStatItem[] = [
    {
      value: "73",
      suffix: "%",
      description: "Businesses cite broken workflows as a top blocker.",
    },
    {
      value: "4",
      suffix: "x",
      description: "faster time-to-scale with a proper systems foundation",
    },
    {
      value: "73",
      suffix: "%",
      description: "Manual work can be reduced with proper automation.",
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
    <div className="relative font-Manrope py-20 md:py-28 overflow-hidden bg-neutral-20">
      {/* Background Image */}
      <motion.img
        src={IMAGES.scalingChallenge}
        alt="Scaling Challenge Background"
        className="absolute inset-0 w-full h-full object-cover z-10"
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      />

      {/* Content */}
      <Container>
        <div className="relative z-10 flex flex-col items-center w-full">
          {/* Badge */}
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
            <p className="text-white subHeading uppercase tracking-wider">
              Why this matters
            </p>
          </motion.div>

          {/* Heading */}
          <motion.h2
            className="text-white text-center font-Manrope text-3xl md:text-[40px] font-semibold leading-tight md:leading-12 max-w-200 mx-auto mt-4"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.14}
          >
            Most{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-10">
              Businesses
            </span>{" "}
            don't struggle because of lack of effort — they struggle because
            their systems aren't{" "}
            <span className="font-Playfair-Display italic font-medium text-primary-10">
              Built to Scale.
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="description text-neutral-10 text-center text-sm md:text-base mt-4 2xl:mt-6 max-w-lg"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.22}
          >
            This resource gives you a clear starting point to fix that.
          </motion.p>

          {/* Stats Grid */}
          <div
            ref={statsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-12 md:mt-17 w-full max-w-350"
          >
            {stats.map((stat, index) => (
              <AnimatedChallengeStatCard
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
    </div>
  );
};

export default TheScalingChallenge;