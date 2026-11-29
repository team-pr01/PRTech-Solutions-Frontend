/* eslint-disable react-hooks/set-state-in-effect */
import { IMAGES } from "../../../assets";
import Button from "../../Reusable/Button/Button";
import Container from "../../Reusable/Container/Container";
import StrategicConsultModal from "../../Shared/StrategicConsultModal/StrategicConsultModal";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AiPoweredSolutions = () => {
  const [isStrategicConsultModalOpen, setIsStrategicConsultModalOpen] =
    useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const matchCardRef = useRef<HTMLDivElement>(null);
  const isMatchCardInView = useInView(matchCardRef, {
    once: true,
    amount: 0.3,
  });
  const [matchScore, setMatchScore] = useState<number>(
    shouldReduceMotion ? 92 : 0
  );

  useEffect(() => {
    if (!isMatchCardInView) return;

    if (shouldReduceMotion) {
      setMatchScore(92);
      return;
    }

    const controls = animate(0, 92, {
      duration: 1.6,
      delay: 0.25,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setMatchScore((prev) => (prev === rounded ? prev : rounded));
      },
    });

    return () => controls.stop();
  }, [isMatchCardInView, shouldReduceMotion]);

  const aiPoweredSolutions = [
    {
      image: IMAGES.contentAware,
      title: "Context-Aware AI Responses",
      description:
        "We implement AI tailored to your business, data, and use cases, delivering insights or outputs.",
    },
    {
      image: IMAGES.smartWorkflowAutomation,
      title: "Smart Workflow Automation",
      description:
        "Automate repetitive processes like lead handling, follow-ups, and internal operations to reduce manual effort.",
    },
    {
      image: IMAGES.customAiIntegration,
      title: "Custom AI Integrations",
      description:
        "Every implementation is designed around your use case .   not plug-and-play tools that barely fit.",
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
    <div className="relative font-medium overflow-hidden">
      <motion.img
        src={IMAGES.serviceBg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      {/* Content */}
      <div className="relative z-10 py-12 md:py-18 2xl:py-25 flex flex-col items-center gap-6 w-full">
        <Container>
          {/* Header */}
          <div className="flex flex-col xl:flex-row gap-6 xl:gap-0 justify-between">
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
                <p className="text-white subHeading">AI POWERED SOLUTION</p>
              </motion.div>

              <motion.h2
                className="text-white heading mt-2.5 max-w-200"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.15}
              >
                Turn Your{" "}
                <span className="font-Playfair-Display italic font-medium text-primary-10">
                  Website
                </span>{" "}
                <span>Into a 24/7 Sales & Operations Machine</span>
              </motion.h2>

              <motion.p
                className="text-white description mt-4 2xl:mt-6 max-w-145"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.25}
              >
                A single source of truth for comprehensive digital health
                compliance, combined with expert hands-on support throughout.
              </motion.p>
            </div>

            <motion.div
              className="w-fit h-fit"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.25}
            >
              <motion.div
                whileHover={
                  shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Button
                  onClick={() => setIsStrategicConsultModalOpen(true)}
                  label="Let's started"
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="mt-10 xl:mt-17 w-full overflow-hidden relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
              {/* 1st Card */}
              <motion.div
                className="border border-neutral-92 rounded-[20px] p-5 lg:p-10 relative"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={0.1}
              >
                <img
                  src={IMAGES.aiSolutionsCardBg}
                  alt=""
                  className="absolute top-0 left-0 bottom-0 right-0 w-full h-full rounded-[20px]"
                />
                <motion.div
                  className="relative z-10 flex flex-col items-center text-center"
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                >
                  <motion.img
                    src={IMAGES.aiAssistant}
                    alt=""
                    className=""
                    animate={
                      shouldReduceMotion ? undefined : { y: [0, -6, 0] }
                    }
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <h3 className="text-base md:text-xl text-white font-semibold mt-7">
                    AI Assistants Built Around Your Business
                  </h3>
                  <p className="text-xs md:text-sm xl:text-base text-neutral-93 p-2">
                    From handling user queries to guiding actions, we build AI
                    systems trained on your data, not generic internet
                    responses.
                  </p>
                </motion.div>
              </motion.div>

              {/* 2nd Card */}
              <motion.div
                ref={matchCardRef}
                className="border border-neutral-92 rounded-[20px] p-5 lg:p-10 relative flex flex-col justify-between h-90 md:h-full"
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={0.2}
              >
                <img
                  src={IMAGES.aiSolutionsCardBg}
                  alt=""
                  className="absolute top-0 left-0 bottom-0 right-0 w-full h-full rounded-[20px]"
                />
                <motion.img
                  src={IMAGES.intelligentMatching}
                  alt=""
                  className="absolute top-24 w-full left-0"
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {/* Heading contents */}
                <div className="flex items-center justify-between pb-2 border-b border-neutral-94/50 relative z-10">
                  <div>
                    <h3 className="text-sm lg:text-lg text-white/80 font-medium">
                      AI Decision Insights
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-94">
                      Smart Matching Results
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm lg:text-lg text-white/80 font-medium">
                      {matchScore}% Match Score
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-94 text-right">
                      High Confidence
                    </p>
                  </div>
                </div>
                <motion.div
                  className="relative z-10 flex flex-col items-center text-center"
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                >
                  <h3 className="text-base md:text-xl text-white font-semibold mt-7">
                    Intelligent Matching & Decision Systems
                  </h3>
                  <p className="text-xs md:text-sm xl:text-base text-neutral-93 mt-2">
                    From user-to-service matching to filtering the right
                    opportunities , AI helps you make faster, smarter decisions.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* 2nd Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 w-full mt-5">
              {/* 1st Card */}
              {aiPoweredSolutions?.map((item, idx) => (
                <motion.div
                  key={item?.title}
                  className="border border-neutral-92 rounded-[20px] p-5 lg:p-10 relative"
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={0.1 + idx * 0.1}
                >
                  <img
                    src={IMAGES.aiSolutionsCardBg}
                    alt=""
                    className="absolute top-0 left-0 bottom-0 right-0 w-full h-full rounded-[20px]"
                  />
                  <motion.div
                    className="relative z-10 flex flex-col items-center justify-between h-full text-center"
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  >
                    <motion.img
                      src={item?.image}
                      alt=""
                      className=""
                      whileHover={
                        shouldReduceMotion ? undefined : { scale: 1.05 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 22,
                      }}
                    />
                    <div className="mt-7">
                      <h3 className="text-xl text-white font-semibold">
                        {item?.title}
                      </h3>
                      <p className="text-neutral-93 p-2">{item?.description}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="flex items-center justify-center mt-10"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.2}
            >
              <motion.div
                whileHover={
                  shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Button
                  onClick={() => setIsStrategicConsultModalOpen(true)}
                  variant="tertiary"
                  label="Get Your AI Strategy Plan"
                />
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </div>

      <StrategicConsultModal
        isModalOpen={isStrategicConsultModalOpen}
        setIsModalOpen={setIsStrategicConsultModalOpen}
        showServiceContext={false}
        isAiService={true}
        preselectedService="AI"
      />
    </div>
  );
};

export default AiPoweredSolutions;