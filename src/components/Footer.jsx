import { FaMapMarkerAlt, FaEnvelope, FaArrowUp, FaPhone } from "react-icons/fa";
import { staggerContainer, slideUp, viewport } from "../lib/animations";
import SocialLinks from "./common/SocialLinks";
import { useState, useEffect } from "react";
import PageLinks from "./common/PageLinks";
import { motion } from "framer-motion";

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
    <footer className="relative bg-gradient-to-b from-primary via-300 to-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-200/5 pointer-events-none" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-200/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12"
          variants={staggerContainer}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          <motion.div className="text-left lg:col-span-1" variants={slideUp}>
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-secondary to-200 bg-clip-text text-transparent">
              Abdul Hanan
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              Full Stack Developer passionate about creating beautiful,
              functional web experiences.
            </p>
            <motion.div
              className="flex items-start gap-3 text-gray-400 hover:text-100 transition-colors group"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <FaMapMarkerAlt
                className="mt-1 flex-shrink-0 group-hover:scale-110 transition-transform"
                size={18}
              />
              <span className="text-sm">Lahore, Pakistan</span>
            </motion.div>
          </motion.div>

          <motion.div variants={slideUp} className="lg:col-span-1">
            <PageLinks />
          </motion.div>

          <motion.div className="text-left lg:col-span-1" variants={slideUp}>
            <h3 className="text-xl sm:text-2xl font-semibold mb-6 relative inline-block">
              Contact
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-secondary to-200 rounded-full" />
            </h3>
            <div className="space-y-4">
              <motion.a
                className="flex items-center gap-3 text-gray-300 hover:text-secondary transition-colors group"
                href="mailto:buttabdulhannan708@gmail.com"
                transition={{ duration: 0.2 }}
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary/20 to-200/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-secondary/30">
                  <FaEnvelope className="text-100" size={18} />
                </div>
                <span className="text-sm sm:text-base break-all">
                  buttabdulhannan708@gmail.com
                </span>
              </motion.a>
              <motion.a
                className="flex items-center gap-3 text-gray-300 hover:text-secondary transition-colors group"
                transition={{ duration: 0.2 }}
                href="tel:+923351338139"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary/20 to-200/20 flex items-center justify-center group-hover:scale-110 transition-transform border border-secondary/30">
                  <FaPhone className="text-100" size={18} />
                </div>
                <span className="text-sm sm:text-base">+92 (335) 1338-139</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div variants={slideUp} className="lg:col-span-1">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent mb-8"
          transition={{ duration: 0.8 }}
          whileInView={{ scaleX: 1 }}
          initial={{ scaleX: 0 }}
          viewport={viewport}
        />

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
          transition={{ duration: 0.6, delay: 0.2 }}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={viewport}
        >
          <p className="text-gray-400 text-sm sm:text-base flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            © {new Date().getFullYear()} Abdul Hanan.
            <motion.span
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
              animate={{ scale: [1, 1.2, 1] }}
            ></motion.span>
            All rights reserved.
          </p>
        </motion.div>
      </div>

      <motion.button
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-secondary to-200 text-white rounded-full shadow-lg flex items-center justify-center z-50 hover:shadow-2xl hover:shadow-secondary/50 transition-all duration-300"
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
      </motion.button>
    </footer>
  );
}

export default Footer;
