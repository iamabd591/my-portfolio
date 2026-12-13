import ProjectCard from "@/components/common/ProjectCard/ProjectCard";
import { Projects as featuredProjects } from "@/lib/Projects";
import { MotionButton, MotionDiv } from "@/lib/motion";
import { SITE_COPY } from "@/lib/aboutContent";
import { useNavigate } from "react-router-dom";
import {
  staggerContainer,
  buttonHover,
  viewport,
  slideUp,
} from "@/lib/animations";

const Projects = () => {
  const flattenedProjects = featuredProjects.flat().slice(0, 6);
  const navigate = useNavigate();

  return (
    <section className="section-y w-full bg-background" id="projects">
      <div className="page-wrap flex flex-col items-center">
        <MotionDiv
          className="mb-10 max-w-3xl text-center sm:mb-14"
          whileInView="visible"
          viewport={viewport}
          variants={slideUp}
          initial="hidden"
        >
          <h2 className="type-section mb-4 sm:mb-6">
            Featured
            <span className="bg-linear-to-r from-secondary to-200 bg-clip-text text-transparent">
              {" "}
              Projects
            </span>
          </h2>
          <p className="type-body text-muted">
            {SITE_COPY.projectsIntro}
          </p>
        </MotionDiv>

        <MotionDiv
          className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10"
          variants={staggerContainer}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          {flattenedProjects.map((p) => (
            <MotionDiv key={p.id} variants={slideUp}>
              <ProjectCard project={p} />
            </MotionDiv>
          ))}
        </MotionDiv>

        <MotionDiv
          transition={{ duration: 0.6, delay: 0.3 }}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={viewport}
          className="mt-12"
        >
          <MotionButton
            onClick={() => navigate("/projects")}
            variants={buttonHover}
            className="type-cta"
            whileHover="hover"
            whileTap="tap"
            initial="rest"
          >
            Explore More Projects
          </MotionButton>
        </MotionDiv>
      </div>
    </section>
  );
};

export default Projects;
