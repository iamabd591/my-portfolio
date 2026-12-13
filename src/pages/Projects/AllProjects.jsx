import ProjectCard from "@/components/common/ProjectCard/ProjectCard";
import { MotionDiv, MotionH2 } from "@/lib/motion";
import { Projects } from "@/lib/Projects";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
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
    <>
      <MotionDiv
        className="w-full min-h-screen bg-background flex flex-col items-center"
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Header />
        <section className="py-20 px-6">
          <MotionH2
            className="text-3xl md:text-4xl font-bold text-foreground mb-10 text-center"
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full sm:px-8 md:px-10"
            variants={staggerContainer}
            viewport={viewport}
            animate="visible"
            initial="hidden"
          >
            {allProjects.map((p) => (
              <MotionDiv key={p.id} variants={slideUp}>
                <ProjectCard project={p} />
              </MotionDiv>
            ))}
          </MotionDiv>
        </section>
      </MotionDiv>
      <Footer />
    </>
  );
};

export default AllProjects;
