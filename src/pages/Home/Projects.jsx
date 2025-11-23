import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import { Projects as featuredProjects } from "../../lib/Projects";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  staggerContainer,
  buttonHover,
  viewport,
  slideUp,
} from "../../lib/animations";

const Projects = () => {
  const flattenedProjects = featuredProjects.flat().slice(0, 6);
  const navigate = useNavigate();

  return (
    <section
      className="w-full min-h-screen bg-primary flex flex-col items-center justify-center py-20 px-6"
      id="projects"
    >
      <motion.div
        className="text-center mb-16"
        whileInView="visible"
        viewport={viewport}
        variants={slideUp}
        initial="hidden"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">
          Featured
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            {" "}
            Projects
          </span>
        </h2>
        <p className="text-gray-200 text-base md:text-xl leading-relaxed">
          Over the years, I've partnered with startups of all sizes and various
          stages to create some truly unique products.
          <br className="hidden md:block" /> Here are a few that I feel were the
          most challenging yet rewarding.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl w-full px-4 md:px-0"
        variants={staggerContainer}
        whileInView="visible"
        viewport={viewport}
        initial="hidden"
      >
        {flattenedProjects.map((p) => (
          <motion.div key={p.id} variants={slideUp}>
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        transition={{ duration: 0.6, delay: 0.3 }}
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 30 }}
        viewport={viewport}
        className="mt-12"
      >
        <motion.button
          className="group relative w-60 h-16 flex items-center justify-center px-6 rounded-full
          bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-semibold cursor-pointer"
          onClick={() => navigate("/projects")}
          variants={buttonHover}
          whileHover="hover"
          whileTap="tap"
          initial="rest"
        >
          Explore More Projects
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Projects;
