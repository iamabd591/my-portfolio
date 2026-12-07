import { motion } from "framer-motion";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

const SocialLinks = ({ title = "Social Accounts", links = [] }) => {
  const defaultLinks = [
    {
      href: "https://www.facebook.com/iamabd591",
      hoverColor: "#3b5998",
      ariaLabel: "Facebook",
      icon: FaFacebook,
    },
    {
      href: "https://www.instagram.com/iamabd591/",
      hoverColor: "#E1306C",
      ariaLabel: "Instagram",
      icon: FaInstagram,
    },
    {
      href: "https://www.linkedin.com/in/abdul-hanan-butt/",
      hoverColor: "#0077b5",
      ariaLabel: "LinkedIn",
      icon: FaLinkedin,
    },
    {
      href: "https://github.com/iamabd591",
      hoverColor: "#6e40c9",
      ariaLabel: "GitHub",
      icon: FaGithub,
    },
    {
      href: "https://wa.me/923351338139",
      hoverColor: "#25D366",
      ariaLabel: "WhatsApp",
      icon: FaWhatsapp,
    },
  ];

  const socialLinks = links.length > 0 ? links : defaultLinks;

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
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        ease: "easeOut",
        duration: 0.5,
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
      <motion.div
        className="flex justify-start space-x-4 sm:space-x-6 flex-wrap"
        variants={containerVariants}
      >
        {socialLinks.map((link, index) => {
          const IconComponent = link.icon;
          return (
            <motion.a
              className="text-muted transition-all duration-300 mb-2"
              aria-label={link.ariaLabel}
              whileTap={{ scale: 0.9 }}
              rel="noopener noreferrer"
              variants={itemVariants}
              href={link.href}
              target="_blank"
              key={index}
              whileHover={{
                transition: { duration: 0.3 },
                color: link.hoverColor,
                scale: 1.2,
                rotate: 5,
              }}
            >
              <IconComponent size={24} />
            </motion.a>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default SocialLinks;
