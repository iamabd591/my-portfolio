import { motion } from "framer-motion";
import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import { Projects as featuredProjects } from "../../lib/Projects";
import { useNavigate } from "react-router-dom";
import { slideUp, staggerContainer, buttonHover, viewport } from "../../lib/animations";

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
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={slideUp}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">
          Featured
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            {" "}
            Projects
          </span>
        </h2>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
          Over the years, I've partnered with startups of all sizes and various
          stages to create some truly unique products.
          <br className="hidden md:block" /> Here are a few that I feel were the
          most challenging yet rewarding.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl w-full px-4 md:px-0"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {flattenedProjects.map((p) => (
          <motion.div key={p.id} variants={slideUp}>
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="mt-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <motion.button
          className="group relative w-60 h-16 flex items-center justify-center px-6 rounded-full
          bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-semibold cursor-pointer"
          onClick={() => navigate("/projects")}
          variants={buttonHover}
          initial="rest"
          whileHover="hover"
          whileTap="tap"
        >
          Explore More Projects
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Projects;
