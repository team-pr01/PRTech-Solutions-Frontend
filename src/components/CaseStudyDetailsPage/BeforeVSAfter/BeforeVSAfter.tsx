import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ICONS, IMAGES } from "../../../assets";
import Container from "../../Reusable/Container/Container";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const BeforeVSAfter = () => {
  const shouldReduceMotion = useReducedMotion();

  const beforeVsAfter = [
    {
      title: "Before",
      items: [
        "Fully manual process end-to-end",
        "No tracking or status visibility",
        "~300 registrations per year",
        "Heavy operational overhead",
      ],
    },
    {
      title: "After",
      items: [
        "Structured digital marketplace",
        "End-to-end hiring pipeline with status",
        "300 registrations in 4 months",
        "Automated workflows, minimal ops load",
      ],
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
    <div className="relative h-fit font-Manrope overflow-x-auto bg-neutral-20">
      <motion.img
        src={IMAGES.beforeVsAfterBg}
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
              <p className="text-white subHeading">Before vs. After</p>
            </motion.div>

            <motion.h2
              className="heading text-white text-center max-w-262 mx-auto mt-2.5"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.14}
            >
              The Transformation at a{" "}
              <span className="font-Playfair-Display italic font-medium">
                Glance
              </span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 gap-5 mt-14">
            {beforeVsAfter.map((data, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={0.1 + index * 0.12}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
              >
                {/* Header */}
                <div
                  className={`${data?.title === "Before" ? "bg-neutral-79" : "bg-white"} px-6 py-3 rounded-t-3xl`}
                >
                  <h3
                    className={`${data?.title === "Before" ? "text-white" : "text-neutral-77"} text-[28px] font-semibold`}
                  >
                    {data?.title}
                  </h3>
                </div>

                <div className="bg-neutral-60 backdrop-blur-[49.5px] px-6 pb-8 pt-4 rounded-b-3xl relative">
                  {data?.title === "After" && (
                    <div className="bg-gradient-after-card absolute top-0 bottom-0 right-0 left-0 rounded-b-3xl" />
                  )}
                  {data?.items?.map((item, itemIdx) => (
                    <motion.div
                      key={itemIdx}
                      initial={{
                        opacity: 0,
                        x: shouldReduceMotion ? 0 : -12,
                      }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion
                          ? 0
                          : 0.18 + index * 0.12 + itemIdx * 0.07,
                        ease: EASE_OUT_EXPO,
                      }}
                      whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                      className="flex items-center gap-3 relative"
                    >
                      <div className="bg-white rounded-full size-8 flex items-center justify-center">
                        <img
                          src={
                            data?.title === "Before"
                              ? ICONS.cancelCircle
                              : ICONS.thunder
                          }
                          alt=""
                          className="size-5"
                        />
                      </div>
                      <p className="text-white text-lg font-medium border-b border-primary-65 pb-4 flex-1 mt-4">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default BeforeVSAfter;