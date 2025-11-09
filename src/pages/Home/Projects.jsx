import { motion } from "framer-motion";
import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import { Projects as featuredProjects } from "../../lib/Projects";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const flattenedProjects = featuredProjects.flat().slice(0, 6);
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        delay: 0.8,
      },
    },
  };

  return (
    <motion.section
      className="w-full min-h-screen bg-primary flex flex-col items-center justify-center py-20 px-6"
      id="projects"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.div
        className="text-center mb-16"
        variants={headerVariants}
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-10"
          variants={headerVariants}
        >
          Featured
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            {" "}
            Projects
          </span>
        </motion.h2>
        <motion.p
          className="text-gray-400 text-base md:text-lg leading-relaxed"
          variants={headerVariants}
        >
          Over the years, I've partnered with startups of all sizes and various
          stages to create some truly unique products.
          <br className="hidden md:block" /> Here are a few that I feel were the
          most challenging yet rewarding.
        </motion.p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl w-full px-4 md:px-0"
        variants={containerVariants}
      >
        {flattenedProjects.map((p, index) => (
          <motion.div
            key={p.id}
            variants={cardVariants}
            custom={index}
            whileHover={{
              y: -10,
              transition: { duration: 0.3 }
            }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="mt-12"
        variants={buttonVariants}
      >
        <motion.button
          className="group relative w-60 h-16 flex items-center justify-center px-6 rounded-full
          bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-semibold
          transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg
          hover:shadow-purple-400/30 cursor-pointer"
          onClick={() => navigate("/projects")}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 25px rgba(200, 19, 162, 0.3)",
            transition: { duration: 0.3 }
          }}
          whileTap={{ scale: 0.95 }}
        >
          Explore More Projects
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default Projects;
