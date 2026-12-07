import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import EmptyState from "../../components/common/EmptyState";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useParams, useNavigate } from "react-router-dom";
import LazyImage from "../../components/common/LazyImage";
import "yet-another-react-lightbox/plugins/captions.css";
import NavBar from "../../components/common/NavBar";
import { FaArrowLeftLong } from "react-icons/fa6";
import Lightbox from "yet-another-react-lightbox";
import { techIcons } from "../../lib/techIcons";
import "yet-another-react-lightbox/styles.css";
import { Projects } from "../../lib/Projects";
import { useState } from "react";

const ProjectDetail = () => {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const navigate = useNavigate();
  const { id } = useParams();

  const flatProjects = Projects.flatMap((group) => group);
  const project = flatProjects.find((p) => p.id === id);

  if (!project)
    return (
      <EmptyState
        title="Project Not Found"
        message="The project you’re looking for doesn’t exist or may have been removed. Please verify the URL or return to the projects list."
      />
    );

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(-1);

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="text-foreground py-16 px-6 md:px-12">
        <button
          className="flex items-center gap-2 text-muted hover:text-foreground transition mb-8 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeftLong className="text-sm" /> Back
        </button>

        <div className="max-w-6xl mx-auto">
          <div className="w-full rounded-xl shadow-lg mb-10 overflow-hidden max-h-[420px]">
            <LazyImage
              className="w-full object-cover h-full"
              src={project.thumbnail}
              alt={project.title}
            />
          </div>

          <div className="flex flex-col gap-4 mb-10">
            <h1 className="text-4xl md:text-5xl font-semibold text-secondary">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-foreground">
              <span className="px-3 py-1 bg-glass border border-200/30 rounded-md">
                {project.company}
              </span>
              <span className="px-3 py-1 bg-glass border border-200/30 rounded-md">
                {project.type}
              </span>
              <span className="px-3 py-1 bg-glass border border-200/30 rounded-md">
                Team: {project.teamMembers}
              </span>
            </div>
          </div>

          <p className="text-muted leading-relaxed text-[15px] md:text-base mb-12 text-justify">
            {project.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {project.images.map((img, index) => (
              <div
                className="overflow-hidden rounded-xl border border-border cursor-pointer"
                onClick={() => openLightbox(index)}
                key={index}
              >
                <LazyImage
                  className="object-cover w-full h-56"
                  alt={`project-${index}`}
                  src={img}
                />
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-foreground/90">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="flex justify-between items-center gap-x-2 px-3 py-1.5 bg-gradient-to-r from-sky-500/20 to-violet-500/20 border border-border text-sm text-muted rounded-md"
                >
                  {techIcons[tech]}
                  <span className="text-xs text-muted font-medium">
                    {tech}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={closeLightbox}
        slides={project.images.map((src, index) => ({
          src,
          alt: `${project.title} - Image ${index + 1}`,
          title: `${project.title} - Image ${index + 1} of ${
            project.images.length
          }`,
        }))}
        plugins={[Zoom, Slideshow, Thumbnails]}
        thumbnails={{
          position: "bottom",
          width: 120,
          height: 80,
          border: 1,
          borderRadius: 4,
          padding: 0,
          gap: 16,
          showToggle: false,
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
