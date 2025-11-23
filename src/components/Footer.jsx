import { slideUp, staggerContainer, viewport } from "../lib/animations";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import SocialLinks from "./common/SocialLinks";
import PageLinks from "./common/PageLinks";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          variants={staggerContainer}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          <motion.div className="text-left" variants={slideUp}>
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
              Contact Info
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <motion.div
                className="flex items-center justify-start"
                transition={{ duration: 0.2 }}
                whileHover={{ x: 5 }}
              >
                <FaEnvelope
                  className="text-100 mr-3 flex-shrink-0 cursor-pointer"
                  size={20}
                />
                <a
                  href="mailto:buttabdulhannan708@gmail.com"
                  className="text-sm sm:text-base"
                >
                  buttabdulhannan708@gmail.com
                </a>
              </motion.div>
              <motion.div
                className="flex items-center justify-start"
                transition={{ duration: 0.2 }}
                whileHover={{ x: 5 }}
              >
                <FaPhone
                  className="text-100 mr-3 flex-shrink-0 cursor-pointer"
                  size={20}
                />
                <a href="tel:+923351338139" className="text-sm sm:text-base">
                  +92 (335) 1338-139
                </a>
              </motion.div>
            </div>
          </motion.div>
          <motion.div variants={slideUp}>
            <PageLinks />
          </motion.div>
          <motion.div variants={slideUp}>
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          className="border-t border-gray-500 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center"
          transition={{ duration: 0.6, delay: 0.3 }}
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          viewport={viewport}
        >
          <p className="text-gray-200 text-sm sm:text-base">
            © {new Date().getFullYear()} Abdul Hanan. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
