import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";

function MsgButton() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "923351338139";
    const message = "Hi Abdul Hanan! I'd like to discuss a project with you.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <motion.button
      className="group relative w-60 h-16 flex items-center justify-between px-6 rounded-full
      bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-semibold
      transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg
      hover:shadow-purple-400/30 cursor-pointer"
      onClick={handleWhatsAppClick}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 25px rgba(200, 19, 162, 0.3)",
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span className="text-lg capitalize tracking-wide">Let's talk now</span>
      <motion.span
        className="w-10 h-10 bg-white rounded-full flex justify-center items-center text-black"
        whileHover={{
          x: 5,
          backgroundColor: "#f3f4f6",
          transition: { duration: 0.3 }
        }}
      >
        <FaArrowRight className="text-lg" />
      </motion.span>
    </motion.button>
  );
}

export default MsgButton;
