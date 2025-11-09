import React from "react";
import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function EmptyState({ title, message }) {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        staggerChildren: 0.2,
        ease: "easeOut",
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ease: "easeOut",
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-primary flex flex-col items-center justify-center text-center px-6"
      variants={containerVariants}
      animate="visible"
      initial="hidden"
    >
      <motion.div
        className="flex flex-col items-center gap-6"
        variants={itemVariants}
      >
        <motion.div variants={itemVariants} className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-600 to-violet-600 blur-lg opacity-40"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              repeat: Infinity,
              ease: "easeInOut",
              duration: 2,
            }}
          />
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              ease: "easeInOut",
              repeat: Infinity,
              duration: 2,
            }}
          >
            <FaExclamationTriangle className="text-5xl text-red-500 relative z-10" />
          </motion.div>
        </motion.div>

        <motion.h1
          className="text-2xl md:text-3xl font-semibold text-white"
          variants={itemVariants}
        >
          {title}
        </motion.h1>

        <motion.p
          className="text-gray-400 max-w-md leading-relaxed text-sm md:text-base"
          variants={itemVariants}
        >
          {message}
        </motion.p>

        <motion.button
          className="mt-4 px-6 py-2.5 rounded-md bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-medium shadow-lg hover:shadow-xl transition"
          onClick={() => navigate(-1)}
          whileTap={{ scale: 0.95 }}
          variants={itemVariants}
          whileHover={{
            boxShadow: "0 0 20px rgba(200, 19, 162, 0.4)",
            transition: { duration: 0.3 },
            scale: 1.05,
          }}
        >
          Back
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default EmptyState;
