import { Link, useLocation } from "react-router-dom";
import { BRAND_SECONDARY } from "../../../lib/brand";
import { motion } from "framer-motion";
import ResumePdf from "../../../assets/Doc/Abdul Hanan Resume.pdf";

const NavLinks = ({ onClick }) => {
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/#about", label: "About Me" },
    { to: "/#services", label: "Services" },
    { to: "/#projects", label: "Projects" },
    { to: ResumePdf, label: "Resume", isExternal: true },
  ];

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
      {links.map(({ to, label, isExternal }) => (
        <motion.div
          whileHover={{
            transition: { duration: 0.2 },
            color: BRAND_SECONDARY,
            scale: 1.05,
          }}
          variants={linkVariants}
          whileTap={{ scale: 0.95 }}
          key={label}
        >
          {isExternal ? (
            <a
              href={to}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-semibold"
              onClick={onClick}
            >
              {label}
            </a>
          ) : (
            <Link
              className="text-foreground font-semibold"
              to={to}
              onClick={(e) => {
                if (to.startsWith("/#") && location.pathname === "/") {
                  e.preventDefault();
                  const id = to.split("#")[1];
                  const element = document.getElementById(id);
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }
                if (onClick) onClick();
              }}
            >
              {label}
            </Link>
          )}
        </motion.div>
      ))}
    </>
  );
};

export default NavLinks;
