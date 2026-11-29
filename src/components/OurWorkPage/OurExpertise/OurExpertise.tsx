import {
  FaCode,
  FaCloud,
  FaMobile,
  FaRocket,
  FaPlug,
  FaDesktop,
} from "react-icons/fa";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import Button from "../../Reusable/Button/Button";
import FeasibilityReviewFormModal from "../../Homepage/FeasibilityReviewFormModal/FeasibilityReviewFormModal";
import { useState } from "react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const expertiseData = [
  {
    id: "01",
    title: "Custom Web Development",
    description:
      "High-performance websites built for real users — fast loading, SEO-ready, and designed to scale as your business grows.",
    icon: FaCode,
    iconBg: "bg-primary-30",
    iconColor: "text-primary-10",
  },
  {
    id: "02",
    title: "SaaS & Platform Development",
    description:
      "Architecture-first development for SaaS products and multi-user platforms designed to support growth without painful rewrites.",
    icon: FaCloud,
    iconBg: "bg-primary-30",
    iconColor: "text-primary-10",
  },
  {
    id: "03",
    title: "Web Applications & Internal Tools",
    description:
      "Secure, scalable web applications and admin dashboards built to handle real-world workflows and operational complexity.",
    icon: FaDesktop,
    iconBg: "bg-primary-30",
    iconColor: "text-primary-10",
  },
  {
    id: "04",
    title: "API & System Integration",
    description:
      "Reliable integrations between services, third-party APIs, and internal systems — built for stability, security, and scale.",
    icon: FaPlug,
    iconBg: "bg-primary-30",
    iconColor: "text-primary-10",
  },
  {
    id: "05",
    title: "Mobile App Development (Android & iOS)",
    description:
      "Production-ready mobile apps focused on usability, performance, and long-term maintainability — not quick MVP shortcuts.",
    icon: FaMobile,
    iconBg: "bg-primary-30",
    iconColor: "text-primary-10",
  },
  {
    id: "06",
    title: "Performance Optimization & Scalability Planning",
    description:
      "Improving real-world speed, Core Web Vitals, and system scalability so products perform well under real usage.",
    icon: FaRocket,
    iconBg: "bg-primary-30",
    iconColor: "text-primary-10",
  },
];

const OurExpertise = () => {
  const [isFeasibilityReviewModalOpen, setIsFeasibilityReviewModalOpen] =
    useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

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
    <div className="sectionPadding bg-gradient-latest-project-bg font-Manrope">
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
            <p className="text-neutral-70 subHeading">Our Expertise</p>
          </motion.div>

          <motion.h2
            className="text-neutral-70 heading mt-2.5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.15}
          >
            Expertise Across{" "}
            <span className="text-primary-10">Web & Application</span>{" "}
            <span className="font-Playfair-Display italic font-medium">
              Development
            </span>
          </motion.h2>

          <motion.p
            className="description text-neutral-80 max-w-179 mx-auto mt-4 2xl:mt-6"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.25}
          >
            We work across the full product lifecycle — from early-stage
            planning to scalable, production-ready systems.
          </motion.p>
        </div>

        {/* Expertise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-5 2xl:gap-7.5 mt-10 xl:mt-14 2xl:mt-18">
          {expertiseData.map((item, idx) => (
            <motion.div
              key={item.id}
              className="grid"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : (idx % 3) * 0.1,
                ease: EASE_OUT_EXPO,
              }}
            >
              <div className="bg-white rounded-2xl p-5 lg:p-8 border border-neutral-91 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${item.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.icon className={`text-2xl ${item.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-neutral-70 text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-80 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Optional: CTA at bottom */}
        <motion.div
          className="flex justify-center mt-5 xl:mt-8 2xl:mt-14"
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
              onClick={() => setIsFeasibilityReviewModalOpen(true)}
              label="Build Yours"
            />
          </motion.div>
        </motion.div>
      </Container>

      <FeasibilityReviewFormModal
        isModalOpen={isFeasibilityReviewModalOpen}
        setIsModalOpen={setIsFeasibilityReviewModalOpen}
      />
    </div>
  );
};

export default OurExpertise;