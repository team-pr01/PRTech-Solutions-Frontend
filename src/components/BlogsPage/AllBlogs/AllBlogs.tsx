/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useCallback } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Container from "../../Reusable/Container/Container";
import BlogCard from "../BlogCard/BlogCard";
import type { TBlog } from "../../../types/blog.type";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AllBlogs = ({
  selectedCategory,
  setSelectedCategory,
  blogs,
  meta,
  fetchMore,
  isLoading,
}: any) => {
  const observerRef = useRef<HTMLDivElement | null>(null);
  const hasMore = meta?.hasMore || false;
  const shouldReduceMotion = useReducedMotion();

  // Categories
  const categories = ["All", "Fintech", "Healthcare", "SaaS", "Development"];

  // Intersection Observer for infinite scroll
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      if (target.isIntersecting && hasMore && !isLoading) {
        fetchMore();
      }
    },
    [hasMore, isLoading, fetchMore],
  );

  useEffect(() => {
    const currentObserver = observerRef.current;
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "200px",
      threshold: 0,
    });

    if (currentObserver) {
      observer.observe(currentObserver);
    }

    return () => {
      if (currentObserver) {
        observer.unobserve(currentObserver);
      }
    };
  }, [handleObserver]);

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
      id="all-blogs"
      className="bg-gradient-latest-project-bg sectionPadding font-Manrope"
    >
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
            <p className="text-neutral-70 subHeading">Blogs</p>
          </motion.div>

          <motion.h2
            className="text-neutral-70 heading mt-2.5"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.15}
          >
            Our{" "}
            <span className="font-Playfair-Display italic font-medium">
              Latest
            </span>{" "}
            <span className="text-primary-10">Blogs</span>
          </motion.h2>

          <motion.p
            className="description text-neutral-80 max-w-179 mx-auto mt-3 lg:mt-6"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.25}
          >
            Explore expert insights, practical guides, and the latest trends in
            web development, AI, software solutions, and digital innovation to
            help you stay ahead in the ever-evolving tech landscape.
          </motion.p>
        </div>

        {/* Category Filters */}
        <motion.div
          className="flex items-center justify-start md:justify-center overflow-x-auto gap-3 md:gap-5 w-full mx-auto mt-10 pb-2 scrollbar-hide [&::-webkit-scrollbar]:hidden"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0.2}
        >
          {categories?.map((category) => (
            <motion.div
              key={category}
              className="shrink-0"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
            >
              <button
                onClick={() => setSelectedCategory(category)}
                className={`py-2 px-5 text-sm 2xl:text-base text-nowrap font-medium text-left rounded-3xl 2xl:rounded-[70px] w-fit transition duration-300 shrink-0 ${
                  selectedCategory === category
                    ? "bg-primary-10 text-white"
                    : "text-neutral-85 bg-primary-10/10 hover:bg-primary-10 hover:text-white"
                }`}
              >
                {category}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {blogs?.map((blog: TBlog, index: number) => (
            <motion.div
              key={blog?._id}
              className="grid"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            >
              <BlogCard blog={blog} />
            </motion.div>
          ))}
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <motion.div
            className="flex justify-center items-center py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-10 border-t-transparent"></div>
          </motion.div>
        )}

        {/* Observer Target */}
        <div ref={observerRef} className="h-10" />

        {/* Empty State */}
        {blogs?.length === 0 && !isLoading && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            <p className="text-gray-500">No blogs found in this category</p>
          </motion.div>
        )}
      </Container>
    </div>
  );
};

export default AllBlogs;
