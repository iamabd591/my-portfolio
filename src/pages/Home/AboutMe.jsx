import { slideLeft, slideRight, scaleIn, viewport } from "../../lib/animations";
import LazyImage from "../../components/common/LazyImage";
import profile from "/src/assets/images/profile.jpg";
import { motion } from "framer-motion";

const AboutMe = () => {
  return (
    <section
      className="w-full h-full bg-surface flex justify-center items-center py-20 px-6"
      id="about"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="flex justify-center lg:justify-end"
            whileInView="visible"
            variants={slideLeft}
            viewport={viewport}
            initial="hidden"
          >
            <motion.div
              transition={{ duration: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="w-80 h-80 rounded-full shadow-2xl border-4 border-background overflow-hidden">
                <LazyImage
                  className="w-full h-full"
                  src={profile}
                  alt="Profile"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent"></div>
            </motion.div>
          </motion.div>

          <motion.div
            className="text-center lg:text-left"
            whileInView="visible"
            variants={slideRight}
            viewport={viewport}
            initial="hidden"
          >
            <motion.h2
              className="text-5xl font-bold text-neutral-900 mb-6 tracking-tight"
              variants={slideRight}
            >
              About Me
            </motion.h2>
            <motion.p
              className="text-xl text-gray-800 text-justify leading-relaxed mb-8"
              variants={slideRight}
            >
              Having worked with React JS for more than a year, I've created
              dynamic, responsive websites that provide outstanding user
              experiences. I've developed cross-platform mobile solutions using
              React Native over the last six months. Throughout my journey, I've
              worked on a variety of projects and taken advantage of freelance
              opportunities to improve my skills in developing scalable,
              effective, and creative software solutions.
            </motion.p>

            <motion.div
              className="bg-200 rounded-xl shadow-lg p-8"
              transition={{ duration: 0.3 }}
              variants={scaleIn}
              whileHover={{
                boxShadow: "0 25px 50px rgba(200, 19, 162, 0.3)",
                scale: 1.05,
              }}
            >
              <div className="flex items-center justify-center lg:justify-start">
                <motion.div
                  className="text-5xl font-bold text-white mr-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  1+
                </motion.div>
                <div>
                  <div className="text-lg font-semibold text-white">
                    Years of Experience
                  </div>
                  <div className="text-sm text-white uppercase tracking-wide">
                    in React JS
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
