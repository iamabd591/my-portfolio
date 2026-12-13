import { MotionButton, MotionDiv } from "@/lib/motion";
import LazyImage from "@/components/common/LazyImage";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const ProjectHero = ({ project, metaItems }) => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-[68vh] min-h-112 w-full sm:h-[62vh] sm:min-h-128 lg:h-[70vh]">
        <div className="absolute inset-0">
          <LazyImage
            className="h-full w-full [&_img]:object-cover [&_img]:object-top"
            src={project.thumbnail}
            alt={project.title}
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/75 to-black/25" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-background/70 via-transparent to-transparent sm:block" />

        <div className="absolute inset-0 z-10">
          <div className="page-wrap flex h-full flex-col justify-between py-5 sm:py-8">
            <MotionButton
              type="button"
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white backdrop-blur-md transition-colors hover:bg-black/55"
              onClick={() => navigate("/projects")}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <FaArrowLeftLong className="text-sm" />
              Back to projects
            </MotionButton>

            <MotionDiv
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-200 sm:mb-3 sm:text-sm">
                Case study
              </p>
              <h1 className="type-hero leading-[1.08] text-white">
                {project.title}
              </h1>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                {metaItems.map((item) => (
                  <span
                    className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm sm:text-sm"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </MotionDiv>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectHero;
