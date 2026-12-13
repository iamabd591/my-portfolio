import { slideLeft, slideRight, viewport } from "@/lib/animations";
import { CONTACT_LINKS, SITE_COPY } from "@/lib/aboutContent";
import { FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MotionDiv } from "@/lib/motion";

const HaveAProject = () => {
  return (
    <section className="section-y w-full bg-background">
      <div className="page-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <MotionDiv
          className="flex min-w-0 flex-col gap-6"
          variants={slideRight}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          <div className="h-1 w-16 rounded-full bg-200" />
          <h2 className="type-section">
            {SITE_COPY.haveProject.lead}
            <br />
            {SITE_COPY.haveProject.rest}
            <span className="text-200">{SITE_COPY.haveProject.accent}</span>
          </h2>
          <p className="type-body max-w-md text-muted">
            {SITE_COPY.haveProject.body}
          </p>
        </MotionDiv>

        <MotionDiv
          variants={slideLeft}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          <a
            className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-border bg-card px-5 py-5 transition-colors hover:border-200/40 sm:px-6"
            href={CONTACT_LINKS.whatsappWith(SITE_COPY.haveProject.message)}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-200/15 text-200">
              <FaWhatsapp className="text-xl" />
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block text-base font-semibold text-foreground sm:text-lg">
                {SITE_COPY.haveProject.action}
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                {SITE_COPY.haveProject.hint}
              </span>
            </span>
            <FiArrowUpRight className="shrink-0 text-xl text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-200" />
          </a>
        </MotionDiv>
      </div>
    </section>
  );
};

export default HaveAProject;
