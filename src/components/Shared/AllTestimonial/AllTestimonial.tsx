import { motion, useReducedMotion, type Variants } from "framer-motion";
import { testimonials } from "../../../data/testimonials";
import Container from "../../Reusable/Container/Container";
import TextTestimonialCard from "./TextTestimonialCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AllTestimonial = () => {
  const shouldReduceMotion = useReducedMotion();

  // Duplicate testimonials for seamless loop
  const allTestimonials = [...testimonials, ...testimonials, ...testimonials];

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
    <div className="sectionPadding font-Manrope bg-white">
      <Container>
        <div>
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
              What{" "}
              <span className="font-Playfair-Display italic font-medium">
                Our Clients
              </span>
              are <span className="text-primary-10">Saying</span>
            </motion.h2>

            <motion.p
              className="description text-neutral-80 max-w-179 mx-auto mb-6 mt-4 2xl:mt-6"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.25}
            >
              We help businesses grow with design, strategy, and genuine care
              but don't just take our word for it.
            </motion.p>
          </div>
        </div>
      </Container>

      {/* Row 1 - Right to Left */}
      <motion.div
        className="mt-12 lg:mt-18 relative overflow-hidden"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        custom={0.2}
      >
        <div className="flex gap-0 lg:gap-6 animate-marquee-right">
          {allTestimonials.map((testimonial, index) => (
            <TextTestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </motion.div>

      {/* Row 2 - Left to Right */}
      {/* <div className="mt-6 relative overflow-hidden">
        <div className="flex gap-0 lg:gap-6 animate-marquee-left">
          {allTestimonials
            .slice()
            .reverse()
            .map((testimonial, index) => (
              <TextTestimonialCard key={index} testimonial={testimonial} />
            ))}
        </div>
      </div> */}

      {/* Add styles */}
      <style>{`
        @keyframes marquee-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        
        @keyframes marquee-left {
          0% {
            transform: translateX(-33.33%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        .animate-marquee-right {
          animation: marquee-right 40s linear infinite;
          width: max-content;
        }
        
        .animate-marquee-left {
          animation: marquee-left 30s linear infinite;
          width: max-content;
        }
        
        .animate-marquee-right:hover,
        .animate-marquee-left:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-right,
          .animate-marquee-left {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AllTestimonial;