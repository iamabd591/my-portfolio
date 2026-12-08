import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { slideLeft, slideRight, viewport } from "../../lib/animations";

const WHATSAPP_URL =
  "https://wa.me/923114482591?text=" +
  encodeURIComponent("Hi Abdul Hanan! I'd like to discuss a project with you.");

const HaveAProject = () => {
  return (
    <section className="w-full bg-background py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 xl:gap-28 lg:px-20 xl:px-28">
        <motion.div
          className="flex flex-col gap-6"
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="h-1 w-16 rounded-full bg-200" />
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Ready to build
            <br />
            something <span className="text-200">great?</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base lg:text-lg">
            Tell me about your product idea. I help teams ship polished Flutter,
            React Native, and React experiences — from MVP to production.
          </p>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-border bg-card px-5 py-5 transition-colors hover:border-200/40 sm:px-6"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-200/15 text-200">
              <FaWhatsapp className="text-xl" />
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block text-base font-semibold text-foreground sm:text-lg">
                Chat on WhatsApp
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                Quick reply within hours
              </span>
            </span>
            <FiArrowUpRight className="shrink-0 text-xl text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-200" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HaveAProject;
