/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import { IMAGES } from "../../../assets";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ResultStat {
  subTitle: string;
  value: string;
  startTarget: number;
  endTarget?: number;
  suffix?: string;
  useComma?: boolean;
  description: string;
}

const AnimatedResultStatCard = ({
  result,
  index,
  isInView,
  shouldReduceMotion,
}: {
  result: ResultStat;
  index: number;
  isInView: boolean;
  shouldReduceMotion: boolean | null;
}) => {
  const [primaryCount, setPrimaryCount] = useState<number>(
    shouldReduceMotion ? result.startTarget : 0
  );
  const [secondaryCount, setSecondaryCount] = useState<number>(
    shouldReduceMotion ? (result.endTarget ?? 0) : 0
  );

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setPrimaryCount(result.startTarget);
      if (result.endTarget !== undefined) {
        setSecondaryCount(result.endTarget);
      }
      return;
    }

    const controls1 = animate(0, result.startTarget, {
      duration: 1.6,
      delay: index * 0.12,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setPrimaryCount((prev) => (prev === rounded ? prev : rounded));
      },
    });

    const controls2 =
      result.endTarget !== undefined
        ? animate(0, result.endTarget, {
            duration: 1.6,
            delay: index * 0.12,
            ease: EASE_OUT_EXPO,
            onUpdate: (latest) => {
              const rounded = Math.round(latest);
              setSecondaryCount((prev) => (prev === rounded ? prev : rounded));
            },
          })
        : undefined;

    return () => {
      controls1.stop();
      controls2?.stop();
    };
  }, [isInView, result.startTarget, result.endTarget, index, shouldReduceMotion]);

  const formattedPrimary = result.useComma
    ? primaryCount.toLocaleString("en-US")
    : primaryCount;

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
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="flex flex-col justify-between p-6 bg-neutral-40 border border-primary-20 rounded-[20px] h-54"
    >
      <div>
        <p className="text-neutral-80 text-sm font-medium uppercase">
          {result?.subTitle}
        </p>
        <h4 className="text-primary-10 text-[44px] font-semibold leading-12 mt-3">
          {result.endTarget !== undefined
            ? `${formattedPrimary}–${secondaryCount}`
            : `${formattedPrimary}${result.suffix ?? ""}`}
        </h4>
      </div>
      <p className="text-neutral-77 text-lg font-medium">
        {result?.description}
      </p>
    </motion.div>
  );
};

const Results = () => {
  const shouldReduceMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const isGridInView = useInView(gridRef, { once: true, amount: 0.25 });

  const results: ResultStat[] = [
    {
      subTitle: "Registrations",
      value: "300",
      startTarget: 300,
      description: "in 4 months — matching their yearly total",
    },
    {
      subTitle: "Jobs posted",
      value: "1,000+",
      startTarget: 1000,
      suffix: "+",
      useComma: true,
      description: "in the first year on the new platform",
    },
    {
      subTitle: "Successfully closed",
      value: "300–400",
      startTarget: 300,
      endTarget: 400,
      description: "completed tutor–guardian matches",
    },
  ];

  const resultImages = [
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

  return (
    <div className="bg-gradient-our-approach sectionPadding font-Manrope">
      <Container>
        {/* Header */}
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
              <p className="text-neutral-70 font-medium uppercase">Results</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5 max-w-220"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              <span className="font-Playfair-Display italic font-medium">
                Growth
              </span>
              That the old model couldn't have{" "}
              <span className="text-primary-10">Reached</span>{" "}
            </motion.h2>
          </div>

          <div className="mt-3 xl:mt-0">
            <motion.p
              className="description text-xs md:text-sm 2xl:text-base text-neutral-80 max-w-90 mb-6 leading-normal"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.22}
            >
              Want something like this? Manual processes holding you back? Let's
              design the right system for your business.
            </motion.p>

            <motion.div
              className="w-fit"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.3}
            >
              <Link to={"/contact-us"}>
                <motion.div
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Button label="Get Your Strategy Plan" />
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Results */}
        <div ref={gridRef} className="mt-14 grid grid-cols-3 gap-6">
          {results?.map((result, index) => (
            <AnimatedResultStatCard
              key={result?.subTitle}
              result={result}
              index={index}
              isInView={isGridInView}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </Container>

      {/* Project- Marquee */}
      <motion.div
        className="mt-20 overflow-hidden"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        custom={0.15}
      >
        <div className="marquee-track">
          <div className="marquee-content">
            {resultImages.map((project, index) => (
              <img
                key={index}
                src={project}
                // alt={`Featured Project ${index + 1}`}
                className="relative w-160 h-130 rounded-3xl object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Results;