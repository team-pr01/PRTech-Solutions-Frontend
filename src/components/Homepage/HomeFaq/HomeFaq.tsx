import { motion, useReducedMotion, type Variants } from "framer-motion";
import Accordion from "../../Reusable/Accordion/Accordion";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HomeFaq = () => {
  const shouldReduceMotion = useReducedMotion();

  const accordingData = [
    {
      title: "What types of software solutions do you build?",
      description:
        "We specialize in custom web and mobile applications, AI-powered systems, workflow automation platforms, marketplace solutions, and enterprise-grade software tailored to your specific business needs.",
    },
    {
      title: "How long does it take to build a custom software solution?",
      description:
        "Timelines vary based on project complexity. A typical MVP (Minimum Viable Product) takes 8-12 weeks, while enterprise solutions may take 4-6 months. We provide detailed timelines during project discovery.",
    },
    {
      title: "Do you offer ongoing maintenance and support?",
      description:
        "Yes. We provide post-launch maintenance packages including bug fixes, security updates, performance monitoring, and feature enhancements. Our support team is available 24/7 for critical issues.",
    },
    {
      title: "What is your development process?",
      description:
        "We follow an agile development process: Discovery → Design → Development → Testing → Deployment → Maintenance. You get full visibility with weekly demos and progress updates.",
    },
    {
      title: "Do you sign NDAs and protect intellectual property?",
      description:
        "Absolutely. We sign NDAs before any discussion. All code, designs, and intellectual property developed for your project is 100% yours upon final payment.",
    },
    {
      title: "What technologies do you specialize in?",
      description:
        "We specialize in React, Next.js, Node.js, Python, TypeScript, Tailwind CSS, AI/ML integration, cloud platforms (AWS, Azure, GCP), and modern database solutions.",
    },
    {
      title: "Can you integrate with my existing systems?",
      description:
        "Yes. We build custom APIs and integrate with third-party services including CRMs, ERPs, payment gateways, marketing tools, and legacy systems.",
    },
    {
      title: "How do you price your services?",
      description:
        "We offer flexible pricing models: fixed-cost for defined scope, hourly for ongoing work, or dedicated team monthly retainers. We provide transparent quotes with no hidden fees.",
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
    <div className="bg-gradient-faq-bg font-Manrope py-12 md:py-18 2xl:py-25">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between gap-10 xl:gap-14 2xl:gap-20">
          {/* Header */}
          <div className="w-full lg:w-[40%] block lg:sticky top-40 self-start">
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
              <p className="text-neutral-70 subHeading">FAQ</p>
            </motion.div>

            <motion.h2
              className="text-neutral-70 heading mt-2.5 max-w-120"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.15}
            >
              Frequently{" "}
              <span className="font-Playfair-Display italic font-medium">
                Asked
              </span>{" "}
              <span className="text-primary-10">Questions</span>{" "}
            </motion.h2>
          </div>

          <motion.div
            className="w-full lgw-[60%]"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            custom={0.2}
          >
            <Accordion accordingData={accordingData} />
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default HomeFaq;