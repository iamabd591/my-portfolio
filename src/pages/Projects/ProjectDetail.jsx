import { techIcons } from "../../components/common/ProjectCard/ProjectCard";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import EmptyState from "../../components/common/EmptyState";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useParams, useNavigate } from "react-router-dom";
import LazyImage from "../../components/common/LazyImage";
import "yet-another-react-lightbox/plugins/captions.css";
import NavBar from "../../components/common/NavBar";
import Lightbox from "yet-another-react-lightbox";
import { FaArrowLeftLong } from "react-icons/fa6";
import "yet-another-react-lightbox/styles.css";
import { Projects } from "../../lib/Projects";
import { motion } from "framer-motion";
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
    <div className="min-h-screen bg-primary">
      <NavBar />
      <motion.div
        className="text-white py-16 px-6 md:px-12"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          className="flex items-center gap-2 text-gray-300 hover:text-white transition mb-8 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeftLong className="text-sm" /> Back
        </button>

        <div className="max-w-6xl mx-auto">
          <motion.div
            className="w-full rounded-xl shadow-lg mb-10 overflow-hidden max-h-[420px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <LazyImage
              className="w-full object-cover max-h-[420px]"
              src={project.thumbnail}
              alt={project.title}
            />
          </motion.div>

          <div className="flex flex-col gap-4 mb-10">
            <h1 className="text-4xl md:text-5xl font-semibold text-secondary">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-white">
              <span className="px-3 py-1 bg-white/5 border border-200/30 rounded-md">
                {project.company}
              </span>
              <span className="px-3 py-1 bg-white/5 border border-200/30 rounded-md">
                {project.type}
              </span>
              <span className="px-3 py-1 bg-white/5 border border-200/30 rounded-md">
                Team: {project.teamMembers}
              </span>
            </div>
          </div>

          <motion.p
            className="text-gray-300 leading-relaxed text-[15px] md:text-base mb-12 text-justify"
            transition={{ delay: 0.2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {project.description}
          </motion.p>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14"
            transition={{ delay: 0.3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {project.images.map((img, index) => (
              <motion.div
                className="overflow-hidden rounded-xl border border-white/10 cursor-pointer"
                onClick={() => openLightbox(index)}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={index}
              >
                <LazyImage
                  className="object-cover w-full h-56 hover:opacity-90 transition"
                  alt={`project-${index}`}
                  src={img}
                />
              </motion.div>
            ))}
          </motion.div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-white/90">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="flex justify-between items-center gap-x-2 px-3 py-1.5 bg-gradient-to-r from-sky-500/20 to-violet-500/20 border border-white/10 text-sm text-gray-200 rounded-md hover:scale-105 transition"
                >
                  {techIcons[tech]}
                  <span className="text-xs text-gray-300 font-medium">
                    {tech}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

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
        plugins={[Zoom, Slideshow]}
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
