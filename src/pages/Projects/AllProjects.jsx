import ProjectCard from "@/components/common/ProjectCard/ProjectCard";
import { MotionDiv, MotionH2 } from "@/lib/motion";
import NavBar from "@/components/common/NavBar";
import { Projects } from "@/lib/Projects";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import {
  staggerContainer,
  pageTransition,
  viewport,
  slideUp,
} from "@/lib/animations";

const AllProjects = () => {
  const allProjects = Projects.flat();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionDiv
      className="flex w-full min-h-screen flex-col bg-background"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <NavBar />
      <section className="section-y w-full">
        <div className="page-wrap flex flex-col items-center">
          <MotionH2
            className="type-section mb-10 text-center sm:mb-14"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            All{" "}
            <span className="bg-linear-to-r from-secondary to-200 bg-clip-text text-transparent">
              Projects
            </span>
          </MotionH2>
          <MotionDiv
            className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10"
            variants={staggerContainer}
            viewport={viewport}
            animate="visible"
            initial="hidden"
          >
            {allProjects.map((project) => (
              <MotionDiv key={project.id} variants={slideUp}>
                <ProjectCard project={project} />
              </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </section>
      <Footer />
    </MotionDiv>
  );
};

export default AllProjects;
