import { BRAND_SECONDARY } from "../../../lib/brand";
import { motion } from "framer-motion";
import { Link } from "react-router";

const ContactButton = ({ onClick, mobile = false }) => (
  <motion.button
    className={`bg-300 text-foreground ${
      mobile ? "px-6 py-3" : "h-12 w-44"
    } rounded-2xl font-semibold text-base hover:opacity-80`}
    whileHover={{
      backgroundColor: BRAND_SECONDARY,
      color: "#ffffff",
      transition: { duration: 0.3 },
      scale: 1.05,
    }}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
  >
    <Link to="/#contact">Contact Me</Link>
  </motion.button>
);

export default ContactButton;
