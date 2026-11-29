import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import CustomTabs from "../../Reusable/CustomTabs/CustomTabs";
import MoreResourceCard from "./MoreResourceCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MoreResources = () => {
  const industries = ["All", "Fintech", "Healthcare", "SaaS", "Ecommerce"];
  const services = ["All", "Web Design", "Development", "SEO", "Automation"];

  // Tab States
  const [activeIndustry, setActiveIndustry] = useState("All");
  const [activeService, setActiveService] = useState("All");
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
    <div className="bg-neutral-72 sectionPadding font-Manrope overflow-hidden">
      <Container>
        {/* Header */}
        <div className="flex flex-col items-center text-center">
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
            <p className="text-neutral-70 font-medium uppercase">Library</p>
          </motion.div>

          <motion.h2
            className="text-neutral-70 heading mt-2.5 max-w-220"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.14}
          >
            Explore{" "}
            <span className="font-Playfair-Display italic font-medium">
              More
            </span>{" "}
            <span className="text-primary-10">Business’s</span>
          </motion.h2>

          <motion.p
            className="description text-xs md:text-sm 2xl:text-base text-neutral-80 text-center mt-6 leading-normal max-w-2xl"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.22}
          >
            Looking for more insights? Explore resources tailored to your
            industry and business needs.
          </motion.p>
        </div>

        {/* Tabs & Cards Container */}
        <div className="mt-10 lg:mt-14 flex flex-col">
          {/* Tabs Section */}
          <motion.div
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 w-full"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.2}
          >
            <CustomTabs
              label="Industry"
              options={industries}
              activeTab={activeIndustry}
              onChange={setActiveIndustry}
              layoutIdPrefix="industry"
            />

            <CustomTabs
              label="Service"
              options={services}
              activeTab={activeService}
              onChange={setActiveService}
              layoutIdPrefix="service"
            />
          </motion.div>

          {/* Cards Grid */}
          <div
            key={`${activeIndustry}-${activeService}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-10"
          >
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="grid"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              >
                <MoreResourceCard />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MoreResources;