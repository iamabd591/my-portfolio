import { slideUp, staggerContainer, viewport } from "@/lib/animations";
import { MotionButton, MotionDiv, MotionSection } from "@/lib/motion";
import LazyImage from "@/components/common/LazyImage";
import { FiMaximize2 } from "react-icons/fi";

const GalleryTile = ({ src, alt, index, total, onOpen, variants }) => {
  return (
    <MotionButton
      className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-card text-left outline-none transition-[border-color,box-shadow] duration-300 hover:border-200/50 hover:shadow-brand-ring focus-visible:border-200 focus-visible:ring-2 focus-visible:ring-200/40"
      variants={variants}
      onClick={onOpen}
      type="button"
    >
      <div className="aspect-16/10 w-full bg-card sm:aspect-video">
        <LazyImage
          className="h-full w-full [&_img]:object-top"
          alt={alt}
          src={src}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-85" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
        <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[11px] tracking-wide text-white backdrop-blur-md sm:text-xs">
          {String(index + 1).padStart(2, "0")}
          <span className="text-white/50">
            {" "}
            / {String(total).padStart(2, "0")}
          </span>
        </span>
        <span className="flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <FiMaximize2 className="text-sm" />
        </span>
      </div>
    </MotionButton>
  );
};

const ProjectGallery = ({ project, gallery, onOpen }) => {
  if (gallery.length === 0) return null;

  return (
    <MotionSection
      variants={staggerContainer}
      whileInView="visible"
      className="relative"
      viewport={viewport}
      initial="hidden"
    >
      <div className="pointer-events-none absolute -top-10 left-1/2 h-40 w-[min(100%,36rem)] -translate-x-1/2 rounded-full bg-secondary/15 blur-[80px]" />

      <MotionDiv
        className="relative mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between"
        variants={slideUp}
      >
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-secondary" />
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              Gallery
            </h2>
          </div>
          <p className="type-body max-w-md text-muted">
            A closer look at the interface — open any frame fullscreen.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-200" />
          {gallery.length} shots
        </div>
      </MotionDiv>

      <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {gallery.map((img, index) => (
          <GalleryTile
            alt={`${project.title} screenshot ${index + 1}`}
            key={`${project.id}-gallery-${index}`}
            onOpen={() => onOpen(index)}
            total={gallery.length}
            variants={slideUp}
            index={index}
            src={img}
          />
        ))}
      </div>
    </MotionSection>
  );
};

export default ProjectGallery;
