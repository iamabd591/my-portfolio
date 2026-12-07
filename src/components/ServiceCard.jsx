import { motion } from "framer-motion";

const ServiceCard = ({ title, description, icon }) => {
  return (
    <motion.div
      className="relative bg-card border border-border rounded-lg p-8 flex flex-col cursor-pointer items-start justify-start text-left h-full"
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{
        boxShadow: "0 20px 40px rgba(200, 19, 162, 0.3)",
        borderColor: "rgba(200, 19, 162, 0.5)",
        y: -8,
      }}
    >
      <div className="absolute top-0 left-0 w-full h-1 rounded-t-xl bg-gradient-to-r from-secondary via-white to-200"></div>

      <motion.div
        className="w-16 h-16 mb-6 flex items-center justify-center bg-surface rounded-xl text-3xl border border-border"
        transition={{ duration: 0.6, ease: "easeInOut" }}
        whileHover={{ rotate: 360, scale: 1.1 }}
      >
        {icon}
      </motion.div>

      <h3 className="text-2xl font-semibold text-foreground mb-3">{title}</h3>
      <p className="text-muted text-base leading-relaxed text-justify">
        {description}
      </p>
    </motion.div>
  );
};

export default ServiceCard;
