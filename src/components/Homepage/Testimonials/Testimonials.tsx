/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
import Container from "../../Reusable/Container/Container";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { testimonials } from "../../../data/testimonials";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Card configurations
const cardConfigs = [
  {
    position: "left",
    bg: "bg-white border-neutral-91",
    textColor: "text-neutral-20",
    rotate: "-rotate-11 mt-10",
  },
  {
    position: "center",
    bg: "bg-primary-10 border-primary-10",
    textColor: "text-white",
    rotate: "z-10 shadow-lg",
  },
  {
    position: "right",
    bg: "bg-white border-neutral-91",
    textColor: "text-neutral-20",
    rotate: "rotate-11 mt-10",
  },
];

interface TestimonialCardProps {
  data: any;
  bg: string;
  textColor: string;
  rotate: string;
  isCenter: boolean;
  index: number;
  direction: number;
  shouldReduceMotion: boolean | null;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const TestimonialCard = ({
  data,
  bg,
  textColor,
  rotate,
  isCenter,
  index,
  direction,
  shouldReduceMotion,
  onMouseEnter,
  onMouseLeave,
}: TestimonialCardProps) => {
  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 70 : -70,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.94,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -70 : 70,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.94,
    }),
  };

  return (
    <motion.div
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`w-86 lg:w-100 xl:w-109 h-127.75 rounded-[30px] xl:rounded-[40px] p-5 lg:p-10 text-center flex flex-col items-center border select-none ${index % 2 === 0 ? "mt-20" : "mt-0"} ${bg} ${textColor} ${rotate}`}
    >
      <img
        src={data.image}
        className="size-18 rounded-full object-cover"
        alt={data.name || ""}
      />

      <h2 className="text-2xl font-medium mt-4">{data.name}</h2>
      <p className="text-sm mt-2 font-light">{data.role}</p>

      <div className="flex items-center justify-center gap-1 mt-20">
        {Array.from({ length: 5 }).map((_, i) => {
          const ratingValue = Number(data.rating);

          if (i < Math.floor(ratingValue)) {
            return (
              <FaStar
                key={i}
                className={`text-xl lg:text-2xl ${isCenter ? "text-white" : "text-[#FF5F5F]"}`}
              />
            );
          } else if (i === Math.floor(ratingValue) && ratingValue % 1 !== 0) {
            return (
              <FaStarHalfAlt
                key={i}
                className={`text-xl lg:text-2xl ${isCenter ? "text-white" : "text-[#FF5F5F]"}`}
              />
            );
          } else {
            return (
              <FaRegStar
                key={i}
                className={`text-xl lg:text-2xl ${isCenter ? "text-white/30" : "text-[#FF5F5F]/30"}`}
              />
            );
          }
        })}
        <p className="text-lg ml-2">{data.rating}</p>
      </div>

      <p className="text-base lg:text-lg mt-6 line-clamp-4">"{data.text}"</p>
    </motion.div>
  );
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Auto-scroll smoothly and pause when hovering a card
  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleSlideChange = (newIndex: number) => {
    if (newIndex === activeIndex) return;
    setDirection(newIndex > activeIndex ? 1 : -1);
    setActiveIndex(newIndex);
  };

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const getCardData = (offset: number) => {
    const index =
      (activeIndex + offset + testimonials.length) % testimonials.length;
    return testimonials[index];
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
    <div
      id="testimonials"
      className="sectionPadding font-Manrope overflow-hidden"
    >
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
            <p className="text-neutral-70 subHeading">TESTIMONIALS</p>
          </motion.div>

          <motion.h2
            className="text-neutral-70 heading mt-2.5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.15}
          >
            What Our{" "}
            <span className="font-Playfair-Display italic font-medium">
              Clients
            </span>{" "}
            are <span className="text-primary-10">Saying</span>{" "}
          </motion.h2>

          <motion.p
            className="description text-neutral-80 max-w-130 mx-auto mb-6 mt-4 2xl:mt-6"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.25}
          >
            We help businesses grow with design, strategy, and genuine care but
            don&apos;t just take our word for it.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          className="-mt-4 xl:mt-18 flex justify-center items-center px-2"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0.2}
          onPanEnd={(_, info) => {
            if (info.offset.x < -50) {
              nextSlide();
            } else if (info.offset.x > 50) {
              prevSlide();
            }
          }}
        >
          <div className="flex justify-center items-center gap-14">
            {cardConfigs.map((config, idx) => {
              const offset = idx === 0 ? -1 : idx === 1 ? 0 : 1;
              const isCenter = idx === 1;
              return (
                <div key={config.position} className="relative flex">
                  <AnimatePresence
                    mode="popLayout"
                    custom={direction}
                    initial={false}
                  >
                    <TestimonialCard
                      key={`card-${activeIndex}-${idx}`}
                      data={getCardData(offset)}
                      bg={config.bg}
                      textColor={config.textColor}
                      rotate={config.rotate}
                      isCenter={isCenter}
                      index={idx}
                      direction={direction}
                      shouldReduceMotion={shouldReduceMotion}
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                    />
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          className="flex items-center justify-center gap-20 mt-0 xl:mt-10"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0.25}
        >
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
          >
            <button
              onClick={prevSlide}
              className="size-10 rounded-full bg-white border border-neutral-65 text-neutral-65 text-lg hover:bg-primary-10 hover:text-white hover:border-primary-10 transition duration-300 flex items-center justify-center cursor-pointer"
            >
              <LuArrowLeft />
            </button>
          </motion.div>

          <div className="flex gap-3">
            {testimonials.map((_, idx) => (
              <motion.div
                key={idx}
                className="flex items-center"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.25 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.85 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
              >
                <button
                  onClick={() => handleSlideChange(idx)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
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
              onClick={nextSlide}
              className="size-10 rounded-full bg-primary-10 border border-primary-10 text-white text-lg hover:bg-primary-10/80 transition duration-300 flex items-center justify-center cursor-pointer"
            >
              <LuArrowRight />
            </button>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
};

export default Testimonials;