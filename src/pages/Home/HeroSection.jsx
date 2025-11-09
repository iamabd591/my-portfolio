import MsgButton from "../../components/common/MsgButton";
import LazyImage from "../../components/common/LazyImage";
import profile from "../../assets/images/profile.jpg";
import { motion } from "framer-motion";

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ease: "easeOut",
        duration: 0.8,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.3,
      },
    },
  };

  return (
    <motion.section
      className="flex flex-col lg:flex-row justify-center items-center w-full min-h-dvh px-6 lg:px-10 gap-8"
      variants={containerVariants}
      animate="visible"
      initial="hidden"
    >
      <motion.div
        className="w-full lg:w-1/2 flex flex-col justify-center items-start text-left gap-5"
        variants={itemVariants}
      >
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold capitalize bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent leading-tight"
          variants={itemVariants}
        >
          React Developer
        </motion.h1>

        <motion.h2
          className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug capitalize"
          variants={itemVariants}
        >
          building seamless <br /> web & mobile experiences
        </motion.h2>

        <motion.p
          className="text-gray-300 text-base md:text-lg leading-relaxed text-justify"
          variants={itemVariants}
        >
          I'm{" "}
          <span className="font-semibold text-secondary cursor-pointer">
            Abdul Hanan
          </span>{" "}
          — a React and React Native developer passionate about creating
          high-performance, scalable applications that deliver exceptional user
          experiences. I also have hands-on experience with backend development,
          enabling me to build complete end-to-end solutions.
        </motion.p>

        <motion.div variants={itemVariants}>
          <MsgButton />
        </motion.div>
      </motion.div>

      <motion.div
        className="w-full lg:w-1/3 flex lg:justify-center items-center"
        variants={imageVariants}
      >
        <motion.div
          className="rounded-xl w-[280px] h-[280px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] shadow-lg shadow-[#c813a2] cursor-pointer overflow-hidden"
          whileHover={{
            transition: { duration: 0.3 },
            scale: 1.05,
            rotate: 2,
          }}
          whileTap={{ scale: 0.95 }}
        >
          <LazyImage
            className="w-full h-full"
            alt="Abdul Hanan"
            src={profile}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;
