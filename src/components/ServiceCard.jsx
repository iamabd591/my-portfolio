import { motion } from "framer-motion";

const ServiceCard = ({ title, description, icon }) => {
  return (
    <motion.div
      className="relative bg-300 border border-gray-800 rounded-lg p-8 flex flex-col cursor-pointer items-start justify-start text-left h-full"
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{
        boxShadow: "0 20px 40px rgba(200, 19, 162, 0.3)",
        borderColor: "rgba(200, 19, 162, 0.5)",
        y: -8,
      }}
    >
      <div className="absolute top-0 left-0 w-full h-1 rounded-t-xl bg-gradient-to-r from-[#c813a2] via-white to-[#9068ef]"></div>

      <motion.div
        className="w-16 h-16 mb-6 flex items-center justify-center bg-white rounded-xl text-3xl"
        transition={{ duration: 0.6, ease: "easeInOut" }}
        whileHover={{ rotate: 360, scale: 1.1 }}
      >
        {icon}
      </motion.div>

      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-100 text-base leading-relaxed text-justify">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
