import LazyImage from "../../components/common/LazyImage";
import profile from "/src/assets/images/profile.jpg";
import { motion } from "framer-motion";

const AboutMe = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.6,
      },
    },
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        ease: "easeOut",
        duration: 0.8,
      },
    },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.4,
      },
    },
  };

  return (
    <motion.section
      className="w-full h-full bg-white flex justify-center items-center py-20 px-6"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      whileInView="visible"
      initial="hidden"
      id="about"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="flex justify-center lg:justify-end"
            variants={leftVariants}
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 rounded-full shadow-2xl border-4 border-white overflow-hidden"
                whileTap={{ scale: 0.95 }}
                whileHover={{
                  transition: { duration: 0.3 },
                  scale: 1.05,
                  rotate: 5,
                }}
              >
                <LazyImage
                  className="w-full h-full"
                  src={profile}
                  alt="Profile"
                />
              </motion.div>
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent"
                transition={{ delay: 0.5, duration: 0.8 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              ></motion.div>
            </div>
          </motion.div>

          <motion.div
            className="text-center lg:text-left"
            variants={rightVariants}
          >
            <motion.h2
              className="text-5xl font-bold text-300 mb-6 tracking-tight"
              variants={rightVariants}
            >
              About Me
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 leading-relaxed mb-8"
              variants={rightVariants}
            >
              With over 1 year of hands-on experience in React JS, I've built
              dynamic and responsive web applications that deliver exceptional
              user experiences. In the past 5 months, I've expanded my expertise
              into React Native, developing cross-platform mobile solutions. My
              journey includes working on multiple diverse projects and
              freelancing opportunities, where I've honed my skills in creating
              scalable, efficient, and innovative software solutions.
            </motion.p>

            <motion.div
              className="bg-200 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              variants={cardVariants}
              whileHover={{
                scale: 1.02,
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center justify-center lg:justify-start">
                <motion.div
                  transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
                  className="text-5xl font-bold text-white mr-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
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
    </motion.section>
  );
};

export default AboutMe;
