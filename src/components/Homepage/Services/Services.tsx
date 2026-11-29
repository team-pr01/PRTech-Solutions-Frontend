import { useState, useEffect } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";
import ServiceCard from "./ServiceCard";
import FeasibilityReviewFormModal from "../FeasibilityReviewFormModal/FeasibilityReviewFormModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Services = () => {
  const [preselectedService, setPreselectedService] = useState<string>("");
  const [isFeasibilityReviewModalOpen, setIsFeasibilityReviewModalOpen] =
    useState<boolean>(false);
  const [isSliderHovered, setIsSliderHovered] = useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const services = [
    {
      id: "01",
      title: "Custom Product & Application Development",
      icon: ICONS.productDevelopment,
      imgSrc: IMAGES.softwareDevelopment,
      description:
        "We design and build web and mobile applications tailored to your business — focusing on scalability, performance, and real-world usability.",
      cta: "Explore Development",
      path: "/services/development",
    },
    {
      id: "02",
      title: "UI/UX & Conversion-Focused Design",
      icon: ICONS.uiUxDesign,
      imgSrc: IMAGES.uiUxDesignService,
      description:
        "We create user experiences that are intuitive, engaging, and built to guide users toward action — not just look visually appealing.",
      cta: "Explore Design",
      path: "/services/design",
    },
    {
      id: "03",
      title: "Cloud, DevOps & System Infrastructure",
      icon: ICONS.deployment,
      imgSrc: IMAGES.cloud,
      description:
        "We set up and optimize the technical foundation of your product to ensure it runs fast, securely, and can scale without issues.",
      cta: "Explore Infrastructure",
      path: "/services/infrastructure",
    },
    {
      id: "04",
      title: "Ongoing Maintenance & Performance Optimization",
      icon: ICONS.maintenance,
      imgSrc: IMAGES.maintenanceAndSupport,
      description:
        "We continuously monitor, improve, and support your system to ensure it performs reliably as your business grows.",
      cta: "Explore Support",
      path: "/services/support",
    },
    {
      id: "05",
      title: "Business Automation & AI Systems",
      icon: ICONS.aiAutomation,
      imgSrc: IMAGES.businessAutomation,
      description:
        "We build systems that automate operations, manage workflows, and integrate AI to reduce manual effort and improve efficiency.",
      cta: "Explore Automation",
      path: "/services/automation",
    },
    {
      id: "06",
      title: "Strategy & Technical Consultation",
      icon: ICONS.technicalConsultation,
      imgSrc: IMAGES.technicalConsultationService,
      description:
        "Before building anything, we analyze your business, identify gaps, and recommend the right technical approach to achieve your goals.",
      cta: "Get Consultation",
      path: "/services/consultation",
    },
    {
      id: "07",
      title: "Graphic Design & Brand Identity",
      icon: ICONS.graphicsDesign,
      imgSrc: IMAGES.graphicsAndBrandIdentityDesign,
      description:
        "We craft memorable brand identities — from logos and color systems to marketing collateral — that communicate your value and create lasting impressions across every touchpoint.",
      cta: "Explore Branding",
      path: "/services/graphic-design",
    },
    {
      id: "08",
      title: "Search Engine Optimization (SEO)",
      icon: ICONS.seoService,
      imgSrc: IMAGES.seo,
      description:
        "We optimize your website's structure, content, and technical foundation to rank higher on search engines — driving organic traffic and qualified leads without ongoing ad spend.",
      cta: "Explore SEO",
      path: "/services/seo",
    },
    {
      id: "09",
      title: "CRM & ERP Solutions",
      icon: ICONS.crm,
      imgSrc: IMAGES.crmAndErp,
      description:
        "We implement and customize powerful CRM and ERP platforms that centralize your customer data, automate workflows, and give you real-time visibility into your entire business operations.",
      cta: "Explore Solutions",
      path: "/services/crm-erp",
    },
  ];

  const duplicatedServices = [
    ...services,
    ...services,
    ...services,
    ...services,
    ...services,
  ];
  const initialVirtualIndex = services.length * 2;
  const [virtualIndex, setVirtualIndex] = useState(initialVirtualIndex);

  // Get card width based on screen size
  const getCardWidth = () => {
    if (typeof window === "undefined") return 280;
    if (window.innerWidth < 640) return 280;
    if (window.innerWidth < 768) return 300;
    if (window.innerWidth < 1024) return 320;
    if (window.innerWidth < 1280) return 320;
    if (window.innerWidth > 1536) return 380;
    return 280;
  };

  const [cardWidth, setCardWidth] = useState(getCardWidth());
  const gap = 24;

  useEffect(() => {
    const handleResize = () => {
      setCardWidth(getCardWidth());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isSliderHovered || isFeasibilityReviewModalOpen) return;

    const interval = setInterval(() => {
      setVirtualIndex((prev) =>
        prev >= duplicatedServices.length - 1 ? initialVirtualIndex : prev + 1
      );
    }, 4500);
    return () => clearInterval(interval);
  }, [
    isSliderHovered,
    isFeasibilityReviewModalOpen,
    duplicatedServices.length,
    initialVirtualIndex,
  ]);

  const targetXOffset =
    -(virtualIndex * (cardWidth + gap)) +
    (typeof window !== "undefined" ? window.innerWidth / 2 - cardWidth / 2 : 0);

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
      id="services"
      className="relative min-h-screen font-medium overflow-x-auto bg-neutral-20"
    >
      <motion.img
        src={IMAGES.serviceBg}
        alt="hero-bg"
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      <div className="relative z-10 py-12 md:py-18 2xl:py-25">
        <Container>
          <div className="text-center">
            <motion.div
              className="flex items-center justify-center gap-2"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.05}
            >
              <div className="size-4 rounded-full border-2 border-white flex items-center justify-center">
                <motion.div
                  className="size-1.5 rounded-full bg-white"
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
              <p className="text-white subHeading">Services</p>
            </motion.div>

            <motion.h2
              className="heading text-white text-center max-w-262 mx-auto mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.15}
            >
              Services{" "}
              <span className="font-Playfair-Display italic font-medium">
                Built Around
              </span>{" "}
              <span className="text-primary-10">Your Business</span>
            </motion.h2>

            <motion.p
              className="description max-w-205 mx-auto mt-4 2xl:mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.25}
            >
              We don't offer fixed service bundles. <br />
              Every solution is designed based on your business model, users,
              and growth goals.
            </motion.p>
          </div>
        </Container>

        {/* Slider Container */}
        <motion.div
          className="mt-10 md:mt-16 w-full overflow-hidden h-120 md:h-130 2xl:h-150 relative flex items-center"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
          onMouseEnter={() => setIsSliderHovered(true)}
          onMouseLeave={() => setIsSliderHovered(false)}
        >
          <motion.div
            animate={{ x: targetXOffset }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 65, damping: 20, mass: 0.9 }
            }
            whileTap={{ cursor: "grabbing" }}
            onPanEnd={(_, info) => {
              if (info.offset.x < -50) {
                setVirtualIndex((prev) =>
                  Math.min(prev + 1, duplicatedServices.length - 1)
                );
              } else if (info.offset.x > 50) {
                setVirtualIndex((prev) => Math.max(prev - 1, 0));
              }
            }}
            className="flex gap-6 items-center w-max px-0 md:px-8"
            style={{ cursor: "grab" }}
          >
            {duplicatedServices.map((service, idx) => {
              const isCardExpanded = idx === virtualIndex;
              return (
                <ServiceCard
                  key={`${service.id}-${idx}`}
                  data={service}
                  isExpanded={isCardExpanded}
                  cardWidth={cardWidth}
                  onClick={() => {
                    setPreselectedService(service?.title);
                    setIsFeasibilityReviewModalOpen(true);
                  }}
                />
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <FeasibilityReviewFormModal
        isModalOpen={isFeasibilityReviewModalOpen}
        setIsModalOpen={setIsFeasibilityReviewModalOpen}
        showServiceContext={false}
        preselectedService={preselectedService}
      />
    </div>
  );
};

export default Services;