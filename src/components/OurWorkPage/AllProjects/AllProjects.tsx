import { motion, useReducedMotion } from "framer-motion";
import LatestProjectsHeader from "../../Homepage/LatestProjects/LatestProjectsHeader";
import Container from "../../Reusable/Container/Container";
import ProjectCard from "./ProjectCard";
import { projectsData } from "../../Homepage/LatestProjects/LatestProjects";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AllProjects = () => {
  // const [activeIndustryTab, setActiveIndustryTab] = useState<string>("All");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      id="all-projects"
      className="bg-gradient-latest-project-bg sectionPadding font-Manrope"
    >
      <Container>
        {/* Header */}
        <LatestProjectsHeader />

        <div className="mt-10 lg:mt-18 flex flex-col items-center">
          {/* Industries tab */}
          {/* <div className="flex items-center justify-center gap-4 px-4 py-2.5 rounded-4xl 2xl:rounded-[73px] shadow-industry-tab bg-white border border-primary-10 w-full md:w-fit overflow-x-auto text-nowrap">
            {industryNames.map((industry) => (
              <button
                key={industry}
                onClick={() => setActiveIndustryTab(industry)}
                className={`py-2 px-5 text-lg font-medium text-left rounded-[70px] w-fit transition duration-300 ${
                  activeIndustryTab === industry
                    ? "bg-primary-10 text-white"
                    : "text-neutral-85 hover:bg-primary-10/10 hover:text-primary-10"
                }`}
              >
                {industry}
              </button>
            ))}
          </div> */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7.5 gap-y-10">
            {projectsData?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : (index % 2) * 0.12,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AllProjects;