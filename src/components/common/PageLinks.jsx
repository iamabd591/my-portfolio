import { BRAND_SECONDARY } from "../../lib/brand";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const PageLinks = ({ title = "Links", links = [] }) => {
  const defaultLinks = [
    { href: "#home", label: "Home", isAnchor: true },
    { href: "#about", label: "About", isAnchor: true },
    { href: "#services", label: "Services", isAnchor: true },
    { href: "/projects", label: "Projects", isAnchor: false },
    { href: "/contact", label: "Contact", isAnchor: false },
  ];

  const pageLinks = links.length > 0 ? links : defaultLinks;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      whileInView="visible"
      className="text-left"
      initial="hidden"
    >
      <motion.h3
        className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-foreground"
        variants={itemVariants}
      >
        {title}
      </motion.h3>
      <motion.ul className="space-y-2 sm:space-y-3" variants={containerVariants}>
        {pageLinks.map((link, index) => (
          <motion.li
            key={index}
            variants={itemVariants}
            whileHover={{
              transition: { duration: 0.2 },
              color: BRAND_SECONDARY,
              x: 5,
            }}
          >
            {link.isAnchor ? (
              <a
                href={link.href}
                className="text-muted hover:text-200 transition-colors text-sm sm:text-base block"
              >
                {link.label}
              </a>
            ) : (
              <Link
                to={link.href}
                className="text-muted hover:text-200 transition-colors text-sm sm:text-base block"
              >
                {link.label}
              </Link>
            )}
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default PageLinks;
