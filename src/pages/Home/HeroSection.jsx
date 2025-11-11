import { motion } from "framer-motion";
import MsgButton from "../../components/common/MsgButton";
import profile from "../../assets/images/profile.jpg";
import { slideLeft, slideRight, staggerContainer } from "../../lib/animations";

const HeroSection = () => {
  return (
    <motion.section 
      className="flex flex-col lg:flex-row justify-center items-center w-full min-h-dvh px-6 lg:px-10 gap-8"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        className="w-full lg:w-1/2 flex flex-col justify-center items-start text-left gap-5"
        variants={slideLeft}
      >
        <motion.h1 
          className="text-5xl md:text-6xl lg:text-7xl font-bold capitalize bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent leading-tight"
          variants={slideLeft}
        >
          React Developer
        </motion.h1>

        <motion.h2 
          className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug capitalize"
          variants={slideLeft}
        >
          building seamless <br /> web & mobile experiences
        </motion.h2>

        <motion.p 
          className="text-gray-300 text-base md:text-lg leading-relaxed text-justify"
          variants={slideLeft}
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

        <motion.div variants={slideLeft}>
          <MsgButton/>
        </motion.div>
      </motion.div>

      <motion.div 
        className="w-full lg:w-1/3 flex lg:justify-center items-center"
        variants={slideRight}
      >
        <motion.img
          className="rounded-xl object-cover w-[280px] h-[280px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] shadow-lg shadow-[#c813a2] cursor-pointer"
          alt="Abdul Hanan"
          src={profile}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;