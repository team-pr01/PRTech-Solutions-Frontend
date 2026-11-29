/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect } from "react";
import JobCard from "./JobCard";
import { FiFilter, FiX } from "react-icons/fi";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useGetAllActiveJobsQuery } from "../../../redux/Features/Job/jobApi";
import type { TJob } from "../../../types/job.type";
import JobCardSkeleton from "../../Skeletons/JobCardSkeleton/JobCardSkeleton";

type WorkMode = "All" | "Remote" | "Hybrid" | "On-site";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const COMPANY_DEPARTMENTS = [
  "All",
  // Tech & Product
  "Engineering",
  "Software Development",
  "Product",
  "Design",
  "UI/UX",
  "QA & Testing",
  "DevOps & Infrastructure",
  "Data & Analytics",
  "AI & Machine Learning",
  "IT & Support",
  "Cybersecurity",

  // Business & Operations
  "Growth & Ops",
  "Marketing",
  "Digital Marketing",
  "Sales",
  "Business Development",
  "Customer Success",
  "Customer Support",
  "Operations",
  "Project Management",
  "Strategy",

  // Corporate & Admin
  "Human Resources",
  "Recruitment",
  "Finance",
  "Accounting",
  "Legal & Compliance",
  "Administration",
  "Procurement",

  // Physical & On-site
  "Warehouse & Logistics",
  "Manufacturing",
  "Field Operations",
  "Facilities Management",
  "Retail",
  "Quality Assurance (Physical)",

  // Creative & Content
  "Content & Copywriting",
  "Video & Production",
  "Public Relations",
];

const OpenPositions = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [selectedWorkMode, setSelectedWorkMode] = useState<WorkMode>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { data, isLoading, isFetching } = useGetAllActiveJobsQuery({
    department: selectedDepartment,
    workMode: selectedWorkMode,
    keyword: searchQuery,
  });
  const jobs = data?.data?.jobs || [];

  // Track screen size to force filter bar open on LG+ screens
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const workModes: WorkMode[] = ["All", "Remote", "Hybrid", "On-site"];

  const resetFilters = () => {
    setSelectedDepartment("All");
    setSelectedWorkMode("All");
    setSearchQuery("");
  };

  // Determine if the filter bar should be visible
  const showFilterBar = isDesktop || isFilterOpen;

  const fadeUpVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 22,
    },
    visible: (delay: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay,
        ease: EASE_OUT_EXPO,
      },
    }),
  };

  return (
    <section
      id="open-positions"
      className="sectionPadding bg-neutral-71 border-t border-neutral-10 font-Manrope"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <motion.div
              className="flex items-center gap-2"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.05}
            >
              <div className="size-3 md:size-4 rounded-full border-2 border-primary-10 flex items-center justify-center">
                <motion.div
                  className="size-1 md:size-1.5 rounded-full bg-primary-10"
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
              <p className="text-neutral-70 font-medium uppercase text-xs md:text-base">
                Open Positions
              </p>
            </motion.div>

            <motion.h2
              className="heading text-neutral-65 mt-4"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.12}
            >
              Find Your{" "}
              <span className="font-Playfair-Display italic font-medium text-primary-10">
                Next Role
              </span>
            </motion.h2>

            <motion.p
              className="description text-xs md:text-sm 2xl:text-base text-neutral-80 max-w-90 mt-3 leading-normal"
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={0.2}
            >
              Explore active opportunities across engineering, product design,
              and strategy. Every role has direct product ownership.
            </motion.p>
          </div>

          {/* Search Box & Mobile Filter Toggle */}
          <motion.div
            className="w-full lg:w-96 flex gap-3"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.2}
          >
            <div className="relative flex-1">
              <label htmlFor="job-search" className="sr-only">
                Search open jobs
              </label>
              <svg
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                />
              </svg>
              <input
                id="job-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role, React, Figma, remote..."
                className="w-full rounded-full border border-neutral-10 bg-white py-3 pl-11 pr-10 text-sm text-neutral-65 placeholder:text-neutral-80 shadow-industry-tab focus:border-primary-10 focus:outline-none focus:ring-2 focus:ring-primary-30"
              />
              <AnimatePresence>
                {searchQuery && (
                  <motion.button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-80 hover:bg-neutral-96 hover:text-neutral-65"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile/Tablet Filter Button (Hidden on LG and up) */}
            <motion.button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="lg:hidden flex items-center justify-center w-12 bg-white border border-neutral-10 rounded-full text-neutral-65 shadow-industry-tab shrink-0"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isFilterOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FiX size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="filter"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -45 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FiFilter size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>

        {/* Filter Bar */}
        <AnimatePresence initial={false}>
          {showFilterBar && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 32 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-neutral-10 bg-white p-4 shadow-industry-tab">
                {/* Department Tabs */}
                <div className="w-175 min-w-0 shrink-0 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
                  <div className="flex w-max flex-nowrap items-center gap-2">
                    {COMPANY_DEPARTMENTS?.map((dept) => {
                      const active = selectedDepartment === dept;

                      return (
                        <motion.div
                          key={dept}
                          className="shrink-0"
                          whileTap={
                            shouldReduceMotion ? undefined : { scale: 0.96 }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 26,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedDepartment(dept)}
                            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs md:text-sm font-medium transition-all ${
                              active
                                ? "bg-gradient-primary-button text-white shadow-chip"
                                : "bg-neutral-96 text-neutral-73 hover:bg-primary-40 hover:text-primary-25"
                            }`}
                          >
                            {dept}
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Work Mode Filter */}
                <div className="flex shrink-0 items-center gap-2 border-t border-neutral-10 pt-3 md:border-t-0 md:pt-0">
                  <span className="mr-1 text-xs font-medium uppercase tracking-wider text-neutral-80">
                    Mode:
                  </span>

                  {workModes.map((mode) => {
                    const active = selectedWorkMode === mode;

                    return (
                      <motion.button
                        key={mode}
                        type="button"
                        onClick={() => setSelectedWorkMode(mode)}
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.95 }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 26,
                        }}
                        className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "bg-neutral-65 text-white"
                            : "bg-neutral-96 text-neutral-73 hover:bg-neutral-10/50"
                        }`}
                      >
                        {mode}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Count */}
        <motion.div
          className="mt-6 flex items-center justify-between text-sm text-neutral-73"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span>
            Showing{" "}
            <strong className="font-semibold text-neutral-65">
              {jobs?.length}
            </strong>{" "}
            {jobs?.length === 1 ? "opening" : "openings"}
          </span>
          <AnimatePresence>
            {(selectedDepartment !== "All" ||
              selectedWorkMode !== "All" ||
              searchQuery) && (
              <motion.button
                type="button"
                onClick={resetFilters}
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: shouldReduceMotion ? 0 : 8 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="text-xs font-semibold text-primary-10 hover:underline"
              >
                Reset all filters
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Job Listings Grid / List */}
        {isLoading || isFetching ? (
          <motion.div
            className="mt-5 grid grid-cols-1 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <JobCardSkeleton key={index} />
            ))}
          </motion.div>
        ) : jobs?.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5">
            {jobs.map((job: TJob, index: number) => (
              <motion.div
                key={job?.jobId}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion
                    ? 0
                    : Math.min(index * 0.06, 0.3),
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              >
                <JobCard job={job} />
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <motion.div
            className="mt-8 rounded-2xl border border-dashed border-neutral-10 bg-white px-6 py-14 text-center"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-40 text-primary-10">
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                />
              </svg>
            </div>
            <h3 className="mt-4 font-Manrope text-xl font-semibold text-neutral-65">
              No matching openings right now
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-neutral-73">
              Try adjusting your department or search filters—or send us an open
              application so we can reach out when a match opens up.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <motion.button
                type="button"
                onClick={resetFilters}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="rounded-full border border-neutral-10 bg-white px-5 py-2.5 text-sm font-medium text-neutral-65 hover:border-primary-10"
              >
                Clear Filters
              </motion.button>
              <motion.button
                type="button"
                whileHover={
                  shouldReduceMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="rounded-full bg-gradient-primary-button px-5 py-2.5 text-sm font-semibold text-white shadow-chip"
              >
                Send Open Application
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default OpenPositions;