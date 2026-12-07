import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import { Projects } from "../../lib/Projects";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { motion } from "framer-motion";
import { useEffect } from "react";
import {
  staggerContainer,
  pageTransition,
  viewport,
  slideUp,
} from "../../lib/animations";

const AllProjects = () => {
  const allProjects = Projects.flat();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <motion.div
        className="w-full min-h-screen bg-background flex flex-col items-center"
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Header />
        <section className="py-20 px-6">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-10 text-center"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            All{" "}
            <span className="bg-gradient-to-r from-secondary to-200 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full sm:px-8 md:px-10"
            variants={staggerContainer}
            viewport={viewport}
            animate="visible"
            initial="hidden"
          >
            {allProjects.map((p) => (
              <motion.div key={p.id} variants={slideUp}>
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </motion.div>
      <Footer />
    </>
  );
};

export default AllProjects;
