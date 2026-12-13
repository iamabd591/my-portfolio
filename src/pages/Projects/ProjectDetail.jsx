import { slideUp, staggerContainer, viewport } from "@/lib/animations";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useParams, useNavigate } from "react-router-dom";
import "yet-another-react-lightbox/plugins/captions.css";
import EmptyState from "@/components/common/EmptyState";
import LazyImage from "@/components/common/LazyImage";
import Lightbox from "yet-another-react-lightbox";
import { FaArrowLeftLong } from "react-icons/fa6";
import "yet-another-react-lightbox/styles.css";
import { FiMaximize2 } from "react-icons/fi";
import { useEffect, useState } from "react";
import { techIcons } from "@/lib/techIcons";
import { Projects } from "@/lib/Projects";
import Footer from "@/components/Footer";
import {
  MotionSection,
  MotionButton,
  MotionAside,
  MotionDiv,
} from "@/lib/motion";

const GalleryTile = ({ src, alt, index, total, onOpen, variants }) => {
  return (
    <MotionButton
      className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-card text-left outline-none transition-[border-color,box-shadow] duration-300 hover:border-200/50 hover:shadow-[0_0_0_1px_rgba(144,104,239,0.25),0_16px_40px_rgba(0,0,0,0.3)] focus-visible:border-200 focus-visible:ring-2 focus-visible:ring-200/40"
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

const ProjectDetail = () => {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const flatProjects = Projects.flatMap((group) => group);
  const project = flatProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <EmptyState
      message="The project you’re looking for doesn’t exist or may have been removed. Please verify the URL or return to the projects list."
        title="Project Not Found"
      />
    );
  }

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(-1);

  const metaItems = [
    project.company,
    project.type,
    project.teamMembers ? `Team ${project.teamMembers}` : null,
  ].filter(Boolean);

  const gallery = project.images ?? [];

  return (
    <div className="min-h-screen bg-background">
      {/* Cinematic hero */}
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
          <div className="absolute inset-0 bg-linear-to-r from-background/70 via-transparent to-transparent hidden sm:block" />

          <div className="absolute inset-0 z-10 flex flex-col justify-between px-5 pb-8 pt-5 sm:px-10 sm:pb-10 sm:pt-8 lg:px-20 xl:px-28">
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
              <h1 className="text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                {project.title}
              </h1>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                {metaItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs text-white/90 backdrop-blur-sm sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      <main className="relative w-full pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-20 xl:px-28">
          {/* Overview + tech */}
          <MotionDiv
            className="mb-14 grid grid-cols-1 gap-10 lg:mb-20 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16"
            variants={staggerContainer}
            whileInView="visible"
            viewport={viewport}
            initial="hidden"
          >
            <MotionSection variants={slideUp}>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-1 w-10 rounded-full bg-secondary" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                  Overview
                </h2>
              </div>
              <p className="text-justify text-base leading-relaxed text-foreground/85 sm:text-lg sm:leading-8">
                {project.description}
              </p>
            </MotionSection>

            {project.technologies?.length > 0 && (
              <MotionAside
              className="h-fit rounded-2xl border border-border bg-card p-5 sm:p-6 lg:sticky lg:top-28"
                variants={slideUp}
              >
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                  Stack
                </h2>
                <div className="flex flex-col gap-2.5">
                  {project.technologies.map((tech) => (
                    <div
                    className="flex items-center gap-3 rounded-xl border border-border/80 bg-background/60 px-3 py-2.5 transition-colors hover:border-200/40"
                      key={tech}
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-200/10 text-200">
                        {techIcons[tech] || (
                          <span className="text-xs font-bold">{tech[0]}</span>
                        )}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </MotionAside>
            )}
          </MotionDiv>

          {gallery.length > 0 && (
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
                  <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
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
                    onOpen={() => openLightbox(index)}
                    total={gallery.length}
                    variants={slideUp}
                    index={index}
                    src={img}
                  />
                ))}
              </div>
            </MotionSection>
          )}
        </div>
      </main>

      <Footer />

      <Lightbox
        slides={gallery.map((src, index) => ({
          alt: `${project.title} - Image ${index + 1}`,
          title: `${project.title} - Image ${index + 1} of ${gallery.length}`,
          src,
        }))}
        plugins={[Zoom, Slideshow, Thumbnails]}
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={closeLightbox}
        thumbnails={{
          position: "bottom",
          showToggle: false,
          borderRadius: 4,
          width: 120,
          height: 80,
          border: 1,
          padding: 0,
          gap: 16,
        }}
        zoom={{
          wheelZoomDistanceFactor: 100,
          pinchZoomDistanceFactor: 100,
          keyboardMoveDistance: 50,
          doubleClickMaxStops: 2,
          doubleClickDelay: 300,
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
          doubleTapDelay: 300,
          scrollToZoom: true,
        }}
        slideshow={{
          autoplay: false,
          delay: 5000,
        }}
        controller={{ closeOnBackdropClick: true }}
        carousel={{
          finite: true,
          preload: 2,
        }}
        animation={{
          fade: 300,
          swipe: 300,
        }}
        styles={{
          container: {
            backgroundColor: "rgba(0, 0, 0, 0.95)",
            backdropFilter: "blur(20px)",
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
          },
          slide: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          },
          button: {
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            transition: "all 0.2s ease",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "50%",
            color: "#ffffff",
            cursor: "pointer",
            fontSize: "18px",
            display: "flex",
            height: "44px",
            border: "none",
            width: "44px",
          },
          buttonHover: {
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            transform: "scale(1.05)",
          },
          buttonActive: {
            backgroundColor: "rgba(255, 255, 255, 0.3)",
            transform: "scale(0.95)",
          },
          toolbar: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(10px)",
            borderRadius: "8px",
            padding: "8px",
            margin: "16px",
          },
        }}
        toolbar={{
          buttons: [
            <button
              key="close"
              onClick={closeLightbox}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
                transition: "all 0.2s ease",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "50%",
                color: "#ffffff",
                cursor: "pointer",
                fontSize: "20px",
                display: "flex",
                height: "44px",
                border: "none",
                width: "44px",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                e.target.style.transform = "scale(1)";
              }}
              aria-label="Close lightbox"
            >
              ✕
            </button>,
          ],
        }}
        on={{
          view: ({ index }) => setLightboxIndex(index),
          entered: () => {},
          exited: () => {},
        }}
      />
    </div>
  );
};

export default ProjectDetail;
