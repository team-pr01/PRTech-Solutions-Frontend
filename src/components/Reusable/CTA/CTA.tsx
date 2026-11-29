// components/Reusable/CTA/CTA.tsx
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { IMAGES } from "../../../assets";
import Button from "../Button/Button";
import Container from "../Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CTAProps {
  backgroundImage?: string;
  title: string;
  description: string;
  primaryButton?: {
    label: string;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "tertiary";
  };
  secondaryButton?: {
    label: string;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "tertiary";
  };
  showButtons?: boolean;
  className?: string;
  textColor?: string;
  contentAlignment?: "left" | "center" | "right";
}

const CTA = ({
  backgroundImage = IMAGES.ctaBg1,
  title,
  description,
  primaryButton,
  secondaryButton,
  showButtons = true,
  className = "",
  textColor = "text-white",
  contentAlignment = "center",
}: CTAProps) => {
  const shouldReduceMotion = useReducedMotion();

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const buttonAlignment = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  const marginAuto = {
    left: "ml-0 mr-auto",
    center: "mx-auto",
    right: "ml-auto mr-0",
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
      className={`relative h-140 font-medium overflow-hidden font-Manrope ${className}`}
    >
      <motion.img
        src={backgroundImage}
        alt=""
        className="w-full h-full absolute inset-0 object-cover"
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <Container>
          <div
            className={`flex flex-col ${alignmentClasses[contentAlignment]} justify-center`}
          >
            <motion.h2
              className={`${textColor} text-3xl md:text-[40px] lg:text-[48px] font-semibold leading-9 md:leading-12 lg:leading-12 max-w-230 ${marginAuto[contentAlignment]}`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.08}
            >
              {title}
            </motion.h2>

            <motion.p
              className={`${textColor} description max-w-150 mt-4 xl:mt-6 ${marginAuto[contentAlignment]}`}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.18}
            >
              {description}
            </motion.p>

            {showButtons && (
              <motion.div
                className={`flex flex-col w-full md:flex-row ${buttonAlignment[contentAlignment]} gap-6 mt-6`}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={0.28}
              >
                {primaryButton && (
                  <motion.div
                    className="w-full md:w-fit"
                    whileHover={
                      shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                    }
                    whileTap={
                      shouldReduceMotion ? undefined : { scale: 0.98 }
                    }
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Button
                      label={primaryButton.label}
                      onClick={primaryButton.onClick}
                      variant={primaryButton.variant || "primary"}
                      className="w-full md:w-fit"
                    />
                  </motion.div>
                )}
                {secondaryButton && (
                  <motion.div
                    className="w-full md:w-fit"
                    whileHover={
                      shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                    }
                    whileTap={
                      shouldReduceMotion ? undefined : { scale: 0.98 }
                    }
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Button
                      label={secondaryButton.label}
                      onClick={secondaryButton.onClick}
                      variant={secondaryButton.variant || "tertiary"}
                      className="w-full md:w-fit"
                    />
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default CTA;