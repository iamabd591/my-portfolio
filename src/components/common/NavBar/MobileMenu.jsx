import ContactButton from "./ContactButton";
import { IoClose } from "react-icons/io5";
import ThemeToggle from "../ThemeToggle";
import { motion } from "framer-motion";
import NavLinks from "./NavLinks";

const MobileMenu = ({ handleToggle }) => {
  return (
    <motion.div
      className="fixed inset-0 min-h-dvh bg-background text-foreground flex flex-col justify-center items-center gap-14 text-xl font-semibold z-40"
      transition={{ duration: 0.5, ease: "easeInOut" }}
      initial={{ x: "100%", opacity: 0 }}
      exit={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      key="mobileMenu"
    >
      <div className="absolute top-8 right-8 flex items-center gap-4">
        <ThemeToggle />
        <button
          className="text-3xl text-foreground hover:text-red-400 transition"
          onClick={handleToggle}
          aria-label="Close menu"
        >
          <IoClose />
        </button>
      </div>

      <NavLinks onClick={handleToggle} />
      <ContactButton onClick={handleToggle} mobile />
    </motion.div>
  );
};

export default MobileMenu;
