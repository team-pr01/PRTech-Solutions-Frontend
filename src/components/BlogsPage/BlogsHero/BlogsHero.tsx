/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import { FiUsers, FiBookOpen, FiTrendingUp } from "react-icons/fi";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const BlogsHero = ({ totalBlogsCount }: { totalBlogsCount: number }) => {
  const shouldReduceMotion = useReducedMotion();

  const [articlesCount, setArticlesCount] = useState<number>(
    shouldReduceMotion ? totalBlogsCount : 0
  );
  const [readersCount, setReadersCount] = useState<number>(
    shouldReduceMotion ? 6585 : 0
  );
  const [impressionsCount, setImpressionsCount] = useState<number>(
    shouldReduceMotion ? 25 : 0
  );
  const prevArticlesRef = useRef<number>(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setArticlesCount(totalBlogsCount);
      prevArticlesRef.current = totalBlogsCount;
      return;
    }

    const startVal = prevArticlesRef.current;
    const controls = animate(startVal, totalBlogsCount, {
      duration: 1.4,
      delay: 0.25,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        prevArticlesRef.current = rounded;
        setArticlesCount((prev) => (prev === rounded ? prev : rounded));
      },
    });

    return () => controls.stop();
  }, [totalBlogsCount, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setReadersCount(6585);
      setImpressionsCount(25);
      return;
    }

    const readersControls = animate(0, 6585, {
      duration: 1.6,
      delay: 0.32,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setReadersCount((prev) => (prev === rounded ? prev : rounded));
      },
    });

    const impressionsControls = animate(0, 25, {
      duration: 1.4,
      delay: 0.4,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setImpressionsCount((prev) => (prev === rounded ? prev : rounded));
      },
    });

    return () => {
      readersControls.stop();
      impressionsControls.stop();
    };
  }, [shouldReduceMotion]);

  const handleScrollToBlogs = () => {
    const element = document.getElementById("all-blogs");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
    <div className="bg-gradient-our-work-hero-bg relative min-h-fit md:min-h-0 md:h-170 xl:h-200 font-Manrope pt-10 lg:pt-0 pb-16 md:pb-0">
      <motion.img
        src={IMAGES.blogsHeroImg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />

      {/* Content */}
      <Container>
        <div className="relative z-10 pt-32 md:pt-45 lg:pt-55 2xl:pt-50 left-1/2 -translate-x-1/2 flex flex-col items-center max-w-300 2xl:max-w-7xl w-full mx-auto px-5 2xl:px-0 text-left">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 w-full">
            {/* Image Section - Hidden on Mobile and Tablet */}
            <motion.div
              className="hidden lg:block rounded-2xl w-full lg:w-1/2 relative"
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 28,
                scale: shouldReduceMotion ? 1 : 0.97,
              }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT_EXPO }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <img
                src={IMAGES.dummyBlogs}
                alt="Blog Cover"
                className="rounded-2xl w-full h-auto object-cover"
              />
              <motion.div
                className="bg-neutral-10 text-neutral-50 font-medium text-center text-xs px-3 py-2 rounded-lg absolute top-4 left-4 backdrop-blur-md"
                animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Explore Our Blog
              </motion.div>
            </motion.div>

            {/* Content Section - Full width on mobile/tablet, 1/2 on desktop */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
              <motion.div
                className="flex items-center gap-2"
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.08}
              >
                <div className="bg-primary-10 text-white font-medium text-center text-xs px-2.5 py-1.5 rounded-3xl">
                  Insights & Stories
                </div>
              </motion.div>

              <motion.h1
                className="text-white text-3xl md:text-[40px] lg:text-[48px] font-semibold leading-tight md:leading-12 lg:leading-14 mt-4"
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.16}
              >
                Stay Informed, Stay Ahead
              </motion.h1>

              <motion.p
                className="text-white mt-4 mb-6 text-sm md:text-base leading-relaxed max-w-2xl lg:max-w-none"
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.24}
              >
                Discover practical guides, industry trends, development tips, AI
                insights, and business strategies to help you stay informed,
                make better decisions, and grow with the latest technology.
              </motion.p>

              {/* Stats */}
              <motion.div
                className="flex items-center justify-center lg:justify-start gap-4 md:gap-6 mb-8 w-full"
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.32}
              >
                <div className="flex items-center gap-2">
                  <FiBookOpen className="text-primary-10 text-lg shrink-0" />
                  <div className="text-left">
                    <p className="text-white font-semibold text-lg leading-tight">
                      {articlesCount}
                      {totalBlogsCount > 20 ? "+" : ""}
                    </p>
                    <p className="text-white/60 text-[10px] md:text-xs">
                      Articles
                    </p>
                  </div>
                </div>
                <div className="w-px h-8 md:h-10 bg-white/20"></div>
                <div className="flex items-center gap-2">
                  <FiUsers className="text-primary-10 text-lg shrink-0" />
                  <div className="text-left">
                    <p className="text-white font-semibold text-lg leading-tight">
                      {readersCount}K+
                    </p>
                    <p className="text-white/60 text-[10px] md:text-xs">
                      Readers
                    </p>
                  </div>
                </div>
                <div className="w-px h-8 md:h-10 bg-white/20"></div>
                <div className="flex items-center gap-2">
                  <FiTrendingUp className="text-primary-10 text-lg shrink-0" />
                  <div className="text-left">
                    <p className="text-white font-semibold text-lg leading-tight">
                      {impressionsCount}K+
                    </p>
                    <p className="text-white/60 text-[10px] md:text-xs">
                      Impressions
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Button */}
              <motion.div
                className="w-full md:w-fit mx-auto lg:mx-0"
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                custom={0.4}
              >
                <motion.div
                  className="w-full md:w-fit"
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Button
                    onClick={handleScrollToBlogs}
                    variant="secondary"
                    label="Explore All Blogs"
                    className="w-full md:w-fit flex items-center justify-center mx-auto lg:mx-0"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default BlogsHero;