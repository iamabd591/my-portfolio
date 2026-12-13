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
    <section id="projects" className="w-full bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 sm:px-10 lg:px-20 xl:px-28">
        <motion.div
          className="mb-10 max-w-3xl text-center sm:mb-14"
          whileInView="visible"
          viewport={viewport}
          variants={slideUp}
          initial="hidden"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-4xl lg:text-5xl">
            Featured
            <span className="bg-gradient-to-r from-secondary to-200 bg-clip-text text-transparent">
              {" "}
              Projects
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base md:text-lg">
            Over the years, I&apos;ve partnered with startups of all sizes and
            various stages to create some truly unique products. Here are a few
            that I feel were the most challenging yet rewarding.
          </p>
        </motion.div>

        <motion.div
          className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10"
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
            className="flex h-14 w-56 cursor-pointer items-center justify-center rounded-full bg-secondary px-6 font-semibold text-white transition-opacity hover:opacity-90 sm:h-16 sm:w-60"
            onClick={() => navigate("/projects")}
            variants={buttonHover}
            whileHover="hover"
            whileTap="tap"
            initial="rest"
          >
            Explore More Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
