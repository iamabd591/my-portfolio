import { motion } from "framer-motion";
import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import NavBar from "../../components/common/NavBar";
import { Projects } from "../../lib/Projects";
import { slideUp, staggerContainer, viewport, pageTransition } from "../../lib/animations";

const AllProjects = () => {
  const allProjects = Projects.flat();

  return (
    <motion.div 
      className="w-full min-h-screen bg-primary flex flex-col items-center"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <NavBar />
      <section className="py-20 px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-white mb-10 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          All{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full sm:px-8 md:px-10"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          viewport={viewport}
        >
          {allProjects.map((p) => (
            <motion.div key={p.id} variants={slideUp}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
};

export default AllProjects;
