import { FaMapMarkerAlt, FaEnvelope, FaArrowUp, FaPhone } from "react-icons/fa";
import { staggerContainer, slideUp, viewport } from "@/lib/animations";
import SocialLinks from "@/components/common/SocialLinks";
import { MotionButton, MotionDiv } from "@/lib/motion";
import { useState, useEffect } from "react";

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-background text-foreground">
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-12 sm:px-10 lg:px-20 xl:px-28">
        <MotionDiv
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12"
          variants={staggerContainer}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          <MotionDiv className="text-left" variants={slideUp}>
            <h3 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
              Abdul Hanan
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-muted sm:text-base">
              Software Developer passionate about creating beautiful, functional
              mobile and web experiences.
            </p>
            <MotionDiv
              className="group flex items-start gap-3 text-muted transition-colors hover:text-100"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <FaMapMarkerAlt
                className="mt-1 shrink-0 transition-transform group-hover:scale-110"
                size={18}
              />
              <span className="text-sm">Lahore, Pakistan</span>
            </MotionDiv>
          </MotionDiv>

          <MotionDiv className="text-left" variants={slideUp}>
            <h3 className="relative mb-6 inline-block text-xl font-semibold sm:text-2xl">
              Contact
              <span className="absolute -bottom-2 left-0 h-1 w-12 rounded-full bg-secondary" />
            </h3>
            <div className="space-y-4">
              <a
                className="group flex items-center gap-3 text-muted transition-colors hover:text-secondary"
                href="mailto:buttabdulhannan708@gmail.com"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/15">
                  <FaEnvelope className="text-100" size={18} />
                </div>
                <span className="whitespace-nowrap text-sm sm:text-base">
                  buttabdulhannan708@gmail.com
                </span>
              </a>
              <a
                className="group flex items-center gap-3 text-muted transition-colors hover:text-secondary"
                href="tel:+923114482591"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/15">
                  <FaPhone className="text-100" size={18} />
                </div>
                <span className="whitespace-nowrap text-sm sm:text-base">
                  +92 (311) 448-2591
                </span>
              </a>
            </div>
          </MotionDiv>

          <MotionDiv variants={slideUp} className="sm:col-span-2 lg:col-span-1">
            <SocialLinks />
          </MotionDiv>
        </MotionDiv>
      </div>

      <div className="h-px w-full bg-border" />

      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 lg:px-20 xl:px-28">
        <MotionDiv
          className="text-center"
          transition={{ duration: 0.6, delay: 0.2 }}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={viewport}
        >
          <p className="text-sm text-muted sm:text-base">
            © {new Date().getFullYear()} Abdul Hanan. All rights reserved.
          </p>
        </MotionDiv>
      </div>

      <MotionButton
        className="fixed right-8 bottom-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-white shadow-lg transition-all duration-300 hover:opacity-90"
        initial={{ opacity: 0, scale: 0 }}
        onClick={scrollToTop}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          scale: showBackToTop ? 1 : 0,
        }}
        whileHover={{ scale: 1.1, rotate: 360 }}
        transition={{ duration: 0.3 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <FaArrowUp size={20} />
      </MotionButton>
    </footer>
  );
}

export default Footer;
