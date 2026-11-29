import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { TBlog } from "../../../types/blog.type";
import Container from "../../Reusable/Container/Container";
import TrendingBlogCard from "./TrendingBlogCard/TrendingBlogCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TrendingBlogs = ({ featuredBlogs }: { featuredBlogs: TBlog[] }) => {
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
    <div className="sectionPadding font-Manrope">
      <Container>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-[40%] lg:sticky lg:h-fit lg:top-35">
            <motion.h1
              className="text-neutral-20 text-3xl md:text-[40px] lg:text-[48px] font-semibold leading-9 md:leading-12 lg:leading-14"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.05}
            >
              Trending Articles You Have to Read
            </motion.h1>

            <motion.p
              className="text-neutral-80 mt-4"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.15}
            >
              The insights, strategies, and technology trends our readers are
              exploring right now.
            </motion.p>
          </div>

          <div className="w-full lg:w-[60%] flex flex-col gap-6">
            {featuredBlogs?.map((blog, index) => (
              <motion.div
                key={blog?._id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : Math.min(index * 0.08, 0.24),
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              >
                <TrendingBlogCard blog={blog} />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default TrendingBlogs;