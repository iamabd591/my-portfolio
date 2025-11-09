import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NavLinks = ({ onClick }) => {
  const links = [
    { to: "/", label: "Home" },
    { to: "#about", label: "About Me" },
    { to: "#services", label: "Services" },
    { to: "#projects", label: "Projects" },
  ];

  const handleNavigation = (e, to) => {
    if (to.startsWith("#")) {
      e.preventDefault();
      const sectionId = to.substring(1);
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = to;
    }
    if (onClick) onClick();
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      {links.map(({ to, label }, index) => (
        <motion.div
          key={to}
          variants={linkVariants}
          whileHover={{
            scale: 1.05,
            color: "#c813a2",
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            className="text-white font-semibold"
            onClick={(e) => handleNavigation(e, to)}
            to={to}
          >
            {label}
          </Link>
        </motion.div>
      ))}
    </>
  );
};

export default NavLinks;
