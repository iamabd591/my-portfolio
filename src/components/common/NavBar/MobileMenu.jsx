import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";
import NavLinks from "./NavLinks";

const MobileMenu = ({ handleToggle }) => {
  return (
    <motion.div
      className="fixed inset-0 min-h-dvh bg-background/95 backdrop-blur-xl text-foreground flex flex-col justify-center items-center gap-14 z-40"
      transition={{ duration: 0.45, ease: "easeInOut" }}
      initial={{ opacity: 0, y: -12 }}
      exit={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      key="mobileMenu"
    >
      <button
        className="absolute top-8 right-8 text-3xl text-foreground hover:text-red-400 transition"
        onClick={handleToggle}
        aria-label="Close menu"
      >
        <IoClose />
      </button>

      <div className="nav-glass rounded-3xl px-10 py-12">
        <NavLinks onClick={handleToggle} variant="stack" />
      </div>
    </motion.div>
  );
};

export default MobileMenu;
