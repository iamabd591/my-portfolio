import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import { Projects as featuredProjects } from "../../lib/Projects";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const flattenedProjects = featuredProjects.flat().slice(0, 6);
  const navigate = useNavigate();
  return (
    <section
      className="w-full min-h-screen bg-primary flex flex-col items-center justify-center py-20 px-6"
      id="projects"
    >
      <div className="text-center mb-16">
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full">
        {flattenedProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      <div className="mt-12">
        <button
          className="group relative w-60 h-16 flex items-center justify-center px-6 rounded-full
          bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-semibold
          transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg
          hover:shadow-purple-400/30 cursor-pointer"
          onClick={() => navigate("/projects")}
        >
          Explore More Projects
        </button>
      </div>
    </section>
  );
};

export default Projects;
