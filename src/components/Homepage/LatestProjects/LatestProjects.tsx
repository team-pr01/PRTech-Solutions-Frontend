/* eslint-disable react-refresh/only-export-components */
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import { IMAGES } from "../../../assets";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import LatestProjectsHeader from "./LatestProjectsHeader";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Project data
export const projectsData = [
  {
    id: 1,
    name: "Bright Tuition Care",
    link: "https://brighttuitioncare.com",
    title:
      "Scaling a Tutor Marketplace 4× Faster with a Structured Hiring Platform",
    tags: [
      "Marketplace Platform",
      "Workflow Automation",
      "Operational Scaling",
      "Dashboard System",
      "EdTech",
    ],
    metrics: [
      "4× increase in registrations",
      "60% reduction in hiring time",
      "10k+ active tutors",
      "98% customer satisfaction",
    ],
    image: IMAGES.brightTuitionCareWebsite,
  },
  {
    id: 2,
    name: "Vedic Wisdom",
    link: "https://vedicwisdom.com",
    title:
      "Spiritual Content & Features Platform Connecting Users to Ancient Vedic Knowledge",
    tags: [
      "Spiritual Platform",
      "Content Management",
      "Community Features",
      "Religious Education",
      "Mobile App",
    ],
    metrics: [
      "500k+ spiritual content pieces",
      "1M+ active users",
      "200+ expert contributors",
      "45+ countries reached",
    ],
    image: IMAGES.vedicWisdomWebsite,
  },
  {
    id: 3,
    name: "Attribution Booster",
    link: "https://attributionbooster.com",
    title:
      "Google Ads Agency Platform Streamlining Campaign Management for Growing Startups",
    tags: [
      "AdTech",
      "Google Ads",
      "Agency Platform",
      "Campaign Analytics",
      "Startup Growth",
    ],
    metrics: [
      "200+ active campaigns",
      "3.5× average ROAS",
      "80+ clients onboarded",
      "45% faster setup time",
    ],
    image: IMAGES.attributionBoosterWebsite,
  },
  {
    id: 4,
    name: "Global Crypto Alliance",
    link: "https://c3global.io",
    title:
      "Comprehensive Cryptocurrency Hub for Trading, Education & Community Engagement",
    tags: [
      "Cryptocurrency",
      "Blockchain",
      "Trading Platform",
      "Educational Content",
      "Community",
    ],
    metrics: [
      "$500M+ trading volume",
      "100k+ community members",
      "50+ supported cryptocurrencies",
      "92% user retention rate",
    ],
    image: IMAGES.globalCryptoAllianceWebsite,
  },
  {
    id: 5,
    name: "Ten Stage Matrix",
    link: "https://tenstagematrix.com",
    title:
      "Referral-Based MLM System with Advanced Matrix Structure & Real-Time Tracking",
    tags: [
      "MLM Platform",
      "Referral System",
      "Matrix Structure",
      "Real-Time Analytics",
      "Commission Tracking",
    ],
    metrics: [
      "10-level referral matrix",
      "15k+ active distributors",
      "85% commission accuracy",
      "40% faster payouts",
    ],
    image: IMAGES.tenStageMatrixWebsite,
  },
  {
    id: 6,
    name: "Logical Media",
    link: "https://logicalmedia.in",
    title:
      "Digital Services Hub Revolutionizing Ad Traffic & Social Media Marketing for Indian Startups",
    tags: [
      "Digital Marketing",
      "Ad Traffic",
      "Social Media",
      "Startup Solutions",
      "Analytics",
    ],
    metrics: [
      "500+ campaigns delivered",
      "120+ client success stories",
      "300% average traffic growth",
      "4.8/5 client satisfaction",
    ],
    image: IMAGES.logicalMediaWebsite,
  },
  // App versions
  {
    id: 7,
    name: "Vedic Wisdom App",
    link: "/",
    title:
      "Mobile App Bringing Ancient Vedic Wisdom & Spiritual Content to Your Fingertips",
    tags: [
      "Mobile App",
      "Spiritual Content",
      "Daily Wisdom",
      "Community",
      "Meditation",
    ],
    metrics: [
      "1M+ app downloads",
      "4.8/5 app store rating",
      "200k+ daily active users",
      "75% user retention",
    ],
    image: IMAGES.vedicWisdomApp,
  },
  {
    id: 8,
    name: "Bright Tuition Care App",
    link: "/",
    title:
      "On-the-Go Learning Platform Connecting Students & Tutors Seamlessly",
    tags: [
      "EdTech App",
      "Mobile Learning",
      "Tutor Connection",
      "Live Classes",
      "Interactive Features",
    ],
    metrics: [
      "500k+ app downloads",
      "4.9/5 app store rating",
      "15k+ tutors onboarded",
      "85% session completion rate",
    ],
    image: IMAGES.brightTuitionCareApp,
  },
];

const LatestProjects = () => {
  // const [activeIndustryTab, setActiveIndustryTab] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // const industries = ["All", "Fintech", "Healthcare", "SaaS", "E-commerce"];
  const currentProject = projectsData[activeIndex];

  return (
    <div className="bg-gradient-latest-project-bg sectionPadding font-Manrope">
      <Container>
        {/* Header */}
        <LatestProjectsHeader />

        <div className="mt-12.5 flex flex-col xl:flex-row justify-between gap-6 2xl:gap-8">
          {/* Industries tab */}
          {/* <div className="flex flex-row xl:flex-col overflow-auto gap- w-full xl:w-[20%]">
            {industries.map((industry) => (
              <button
                key={industry}
                onClick={() => setActiveIndustryTab(industry)}
                className={`py-2 px-5 text-sm 2xl:text-base text-nowrap font-medium text-left rounded-3xl 2xl:rounded-[70px] w-fit transition duration-300 ${
                  activeIndustryTab === industry
                    ? "bg-primary-10 text-white"
                    : "text-neutral-85 hover:bg-primary-10/10 hover:text-primary-10"
                }`}
              >
                {industry}
              </button>
            ))}
          </div> */}

          <div className="flex flex-col lg:flex-row gap-5 w-full">
            {/* Middle part - Carousel */}
            <motion.div
              className="w-full lg:w-[60%]"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            >
              <Swiper
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                modules={[Navigation, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                navigation={false}
                pagination={false}
                className="rounded-[20px] overflow-hidden"
              >
                {projectsData.map((project) => (
                  <SwiperSlide key={project.id}>
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full object-cover rounded-[20px]"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>

            {/* Right part */}
            <motion.div
              className="flex flex-col justify-between h-fit w-full lg:w-[40%]"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT_EXPO }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject?.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                >
                  <div>
                    <h3 className="text-neutral-70 font-semibold text-lg">
                      <Link
                        to={currentProject?.link || "/"}
                        target="_blank"
                        className="text-primary-10 underline"
                      >
                        {currentProject?.name}
                      </Link>{" "}
                      {currentProject?.title}
                    </h3>

                    <div className="flex items-center gap-2 flex-wrap mt-3">
                      {currentProject?.tags.map((tag, idx) => (
                        <motion.div
                          key={tag}
                          initial={{
                            opacity: 0,
                            scale: shouldReduceMotion ? 1 : 0.92,
                          }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.25,
                            delay: idx * 0.03,
                            ease: EASE_OUT_EXPO,
                          }}
                          whileHover={
                            shouldReduceMotion ? undefined : { y: -2 }
                          }
                          className="px-3 py-2 bg-primary-30 rounded-lg text-primary-10 text-[10px] 2xl:text-xs font-medium"
                        >
                          {tag}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-project-metrics-bg p-4 rounded-xl mt-3 lg:mt-6 2xl:mt-10">
                    <h4 className="text-neutral-80 text-xs font-medium">
                      Key Metrics
                    </h4>
                    <div className="flex flex-col gap-2 mt-2">
                      {currentProject?.metrics.map((metric, idx) => (
                        <motion.p
                          key={metric}
                          initial={{
                            opacity: 0,
                            x: shouldReduceMotion ? 0 : -8,
                          }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.06 + idx * 0.04,
                            ease: EASE_OUT_EXPO,
                          }}
                          className="text-neutral-65 font-medium border-b border-primary-35 pb-3 text-xs 2xl:text-sm"
                        >
                          {metric}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Navigation buttons and pagination dots */}
        <motion.div
          className="flex items-center justify-center gap-20 mt-10"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT_EXPO }}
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
            {projectsData.map((_, idx) => (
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
      </Container>
    </div>
  );
};

export default LatestProjects;