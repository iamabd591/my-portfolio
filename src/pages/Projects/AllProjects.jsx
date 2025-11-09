import { motion } from "framer-motion";
import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import NavBar from "../../components/common/NavBar";
import { Projects } from "../../lib/Projects";

const AllProjects = () => {
  const allProjects = Projects.flat();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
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

  return (
    <motion.div
      className="w-full min-h-screen bg-primary flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <NavBar />
      <motion.section
        className="py-20 px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white mb-10 text-center"
          variants={headerVariants}
        >
          All{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full sm:px-8 md:px-10"
          variants={containerVariants}
        >
          {allProjects.map((p, index) => (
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
      </motion.section>
    </motion.div>
  );
};

export default AllProjects;
