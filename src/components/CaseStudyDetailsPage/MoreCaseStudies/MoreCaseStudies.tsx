import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import MoreCaseStudyCard from "./MoreCaseStudyCard/MoreCaseStudyCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRef, useState } from "react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MoreCaseStudies = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const moreCaseStudies = [1, 2, 3, 4, 5];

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
    <div className="sectionPadding font-Manrope bg-neutral-72">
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
            <p className="text-neutral-70 subHeading">Case Studies</p>
          </motion.div>

          <motion.h2
            className="text-neutral-70 heading mt-2.5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.14}
          >
            Explore more{" "}
            <span className="font-Playfair-Display italic font-medium">
              case
            </span>{" "}
            <span className="text-primary-10">studies</span>
          </motion.h2>
        </div>
      </Container>

      <motion.div
        className="mt-17.5 pl-80"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        custom={0.18}
      >
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={2.2}
          navigation={false}
          pagination={false}
          className="rounded-[20px] overflow-hidden"
        >
          {moreCaseStudies.map((caseStudy, index) => (
            <SwiperSlide key={index}>
              <MoreCaseStudyCard caseStudy={caseStudy} />
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* Navigation buttons and pagination dots */}
      <motion.div
        className="flex items-center justify-center gap-20 mt-10 max-w-300 2xl:max-w-7xl w-full mx-auto px-4 2xl:px-0"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0.22}
      >
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="size-10 rounded-full bg-white border border-neutral-65 text-neutral-65 text-lg hover:bg-primary-10 hover:text-white hover:border-primary-10 transition duration-300 flex items-center justify-center"
          >
            <LuArrowLeft />
          </button>
        </motion.div>

        {/* Custom Pagination Dots */}
        <div className="flex items-center gap-3">
          {moreCaseStudies.map((_, idx) => (
            <motion.div
              key={idx}
              className="flex items-center"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.25 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.85 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
            >
              <button
                onClick={() => swiperRef.current?.slideTo(idx)}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === idx
                    ? "w-8 h-2 bg-primary-10"
                    : "w-2 h-2 bg-neutral-50/50 hover:bg-primary-10/50"
                }`}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="size-10 rounded-full bg-primary-10 border border-primary-10 text-white text-lg hover:bg-primary-10/80 transition duration-300 flex items-center justify-center"
          >
            <LuArrowRight />
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MoreCaseStudies;