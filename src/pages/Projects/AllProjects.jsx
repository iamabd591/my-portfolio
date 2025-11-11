import ProjectCard from "../../components/common/ProjectCard/ProjectCard";
import NavBar from "../../components/common/NavBar";
import { Projects } from "../../lib/Projects";

const AllProjects = () => {
  const allProjects = Projects.flat();

  return (
    <div className="w-full min-h-screen bg-primary flex flex-col items-center">
      <NavBar />
      <section className="py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 text-center">
          All{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full sm:px-8 md:px-10">
          {allProjects.map((p, index) => (
            <div key={p.id}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AllProjects;
