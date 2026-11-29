import { motion, useReducedMotion } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import CaseStudyCard from "./CaseStudyCard/CaseStudyCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AllCaseStudies = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-gradient-case-studies font-Manrope sectionPadding">
      <Container>
        <div className="flex flex-col gap-12">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: shouldReduceMotion ? 0 : index === 0 ? 0.05 : 0.1,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            >
              <CaseStudyCard />
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default AllCaseStudies;