import ContactButton from "./ContactButton";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";
import NavLinks from "./NavLinks";

const MobileMenu = ({ handleToggle }) => {
  return (
    <motion.div
      className="fixed inset-0 min-h-dvh bg-black flex flex-col justify-center items-center gap-14 text-xl font-semibold z-40"
      transition={{ duration: 0.5, ease: "easeInOut" }}
      initial={{ x: "100%", opacity: 0 }}
      exit={{ x: "-100%", opacity: 0 }}
      animate={{ x: 1, opacity: 1 }}
      key="mobileMenu"
    >
      <button
        className="absolute top-8 right-8 text-3xl text-white hover:text-red-400 transition"
        onClick={handleToggle}
      >
        <IoClose />
      </button>

      <NavLinks onClick={handleToggle} />
      <ContactButton onClick={handleToggle} mobile />
    </motion.div>
  );
};

export default MobileMenu;