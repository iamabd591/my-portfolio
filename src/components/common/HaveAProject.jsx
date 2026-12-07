import { motion } from "framer-motion";
import MsgButton from "./MsgButton";

const HaveAProject = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.3,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.6,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.section
      className="w-full min-h-screen bg-gradient-to-br from-background via-200/25 to-background dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 flex flex-col justify-center items-center py-20 px-6 relative overflow-hidden"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      whileInView="visible"
      initial="hidden"
    >
      <motion.div
        className="absolute inset-0 opacity-10"
        transition={{ duration: 1 }}
        animate={{ opacity: 0.1 }}
        initial={{ opacity: 0 }}
      >
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
        ></motion.div>
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-pink-500 rounded-full blur-xl"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1 }}
        ></motion.div>
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-blue-500 rounded-full blur-2xl"
          variants={floatingVariants}
          transition={{ delay: 2 }}
          animate="animate"
        ></motion.div>
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 leading-tight"
          variants={textVariants}
        >
          Have projects in mind? <br />
          <span className="bg-gradient-to-r from-secondary to-200 bg-clip-text text-transparent">
            Let's work together
          </span>
        </h2>

        <p
          className="text-muted text-lg sm:text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
          variants={textVariants}
        >
          I'm Abdul Hanan — a React Developer helping startups build performant,
          scalable, and visually engaging web and mobile applications.
        </p>

        <div className="flex justify-center" variants={buttonVariants}>
          <MsgButton />
        </div>
      </div>

      <div
        className="absolute top-10 left-10 w-4 h-4 bg-foreground rounded-full opacity-60"
        animate={{
          opacity: [0.6, 1, 0.6],
          scale: [1, 1.2, 1],
        }}
        transition={{
          ease: "easeInOut",
          repeat: Infinity,
          duration: 2,
        }}
      ></div>
      <div
        className="absolute top-20 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-40"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          ease: "easeInOut",
          duration: 2.5,
        }}
      ></div>
      <div
        className="absolute bottom-10 left-20 w-3 h-3 bg-pink-400 rounded-full opacity-50"
        animate={{
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.3, 1],
        }}
        transition={{
          repeat: Infinity,
          ease: "easeInOut",
          duration: 1.8,
        }}
      ></div>
      <div
        className="absolute bottom-20 right-10 w-5 h-5 bg-blue-400 rounded-full opacity-45"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          ease: "easeInOut",
          repeat: Infinity,
          duration: 3,
        }}
      ></div>
    </motion.section>
  );
};

export default HaveAProject;
