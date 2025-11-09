import { motion } from "framer-motion";

const ServiceCard = ({ title, description, icon }) => {
  return (
    <motion.div
      className="relative bg-300 border border-gray-800 rounded-lg p-8 flex flex-col
      cursor-pointer items-start justify-start text-left transition-all duration-300 ease-in-out
      hover:scale-105"
      whileHover={{
        scale: 1.05,
        y: -5,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="absolute top-0 left-0 w-full h-1 rounded-t-xl bg-gradient-to-r from-[#c813a2] via-white to-[#9068ef]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      ></motion.div>

      <motion.div
        className="w-16 h-16 mb-6 flex items-center justify-center bg-white rounded-xl text-3xl"
        whileHover={{
          rotate: 360,
          transition: { duration: 0.6 }
        }}
      >
        {icon}
      </motion.div>

      <motion.h3
        className="text-2xl font-semibold text-white mb-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {title}
      </motion.h3>
      <motion.p
        className="text-gray-400 text-sm leading-relaxed text-justify"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {description}
      </motion.p>
    </motion.div>
  );
};

export default ServiceCard;
