import { slideUp, staggerContainer, viewport } from "@/lib/animations";
import { MotionAside, MotionDiv, MotionSection } from "@/lib/motion";
import ProjectGallery from "@/pages/Projects/ProjectGallery";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/captions.css";
import EmptyState from "@/components/common/EmptyState";
import ProjectHero from "@/pages/Projects/ProjectHero";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { techIcons } from "@/lib/techIcons";
import { Projects } from "@/lib/Projects";
import Footer from "@/components/Footer";
import {
  lightboxSettings,
  lightboxPlugins,
  lightboxStyles,
} from "@/lib/projectLightbox";

const ProjectDetail = () => {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = Projects.flatMap((group) => group).find(
    (item) => item.id === id,
  );

  if (!project) {
    return (
      <EmptyState
        message="The project you’re looking for doesn’t exist or may have been removed. Please verify the URL or return to the projects list."
        title="Project Not Found"
      />
    );
  }

  const metaItems = [
    project.teamMembers ? `Team ${project.teamMembers}` : null,
    project.company,
    project.type,
  ].filter(Boolean);

  const gallery = project.images ?? [];

  return (
    <div className="min-h-screen bg-background">
      <ProjectHero project={project} metaItems={metaItems} />

      <main className="relative w-full pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="page-wrap">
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
              <p className="type-body text-justify text-foreground/85">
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

          <ProjectGallery
            onOpen={setLightboxIndex}
            project={project}
            gallery={gallery}
          />
        </div>
      </main>

      <Footer />

      <Lightbox
        slides={gallery.map((src, index) => ({
          alt: `${project.title} - Image ${index + 1}`,
          title: `${project.title} - Image ${index + 1} of ${gallery.length}`,
          src,
        }))}
        close={() => setLightboxIndex(-1)}
        plugins={lightboxPlugins}
        open={lightboxIndex >= 0}
        styles={lightboxStyles}
        index={lightboxIndex}
        {...lightboxSettings}
        toolbar={{
          buttons: [
            <button
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-white/10 text-xl text-white transition hover:scale-105 hover:bg-white/20 active:scale-95"
              onClick={() => setLightboxIndex(-1)}
              aria-label="Close lightbox"
              type="button"
              key="close"
            >
              ✕
            </button>,
          ],
        }}
        on={{
          view: ({ index }) => setLightboxIndex(index),
        }}
      />
    </div>
  );
};

export default ProjectDetail;
