import LazyImage from "@/components/common/LazyImage";
import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const { id, title, thumbnail } = project;
  const navigate = useNavigate();

  const openProject = () => navigate(`/project/${id}`);

  return (
    <article
      className="group flex w-full cursor-pointer flex-col"
      onClick={openProject}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProject();
        }
      }}
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-card">
        <LazyImage
          src={thumbnail}
          alt={title}
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55" />
        <h3 className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {title}
        </h3>
      </div>

      <div className="flex items-center justify-between gap-4 pt-4">
        <p className="truncate text-base font-medium text-foreground sm:text-lg">
          {title}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openProject();
          }}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-200/40 hover:text-200"
          aria-label={`Open ${title}`}
        >
          <FiArrowUpRight className="text-lg" />
        </button>
      </div>
    </article>
  );
};

export default ProjectCard;
